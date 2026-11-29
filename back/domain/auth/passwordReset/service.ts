import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BackgroundTasks } from '../../../infrastructure/background/service';
import { MailService } from '../../../infrastructure/mail/service';
import { User } from '../../user/model';
import { UserMapper } from '../../user/mapper';
import { UserRepository } from '../../user/repository';
import { PasswordService } from '../emailAndPassword/password.service';
import { frontUrl } from '../front-url';
import { PASSWORD_RESET } from '../tokens/constants';
import { AuthTokenRepository } from '../tokens/repository';
import { PASSWORD_RESET_LINK } from './constants';
import { passwordResetEmail } from './emails';

@Injectable()
export class PasswordResetService {
  constructor(
    private readonly tokens: AuthTokenRepository,
    private readonly users: UserRepository,
    private readonly passwords: PasswordService,
    private readonly mapper: UserMapper,
    private readonly mail: MailService,
    private readonly background: BackgroundTasks,
    private readonly config: ConfigService,
  ) {}

  /** Sends a link, and says nothing about whether there was anyone to send it
   *  to. The caller is not signed in, so an honest answer would turn this into
   *  a way to test which addresses have accounts here. The lookup, the token
   *  and the mail all happen after the answer has gone: what they cost must not
   *  show in the response time. */
  request(email: string): void {
    this.background.run('password reset link', async (): Promise<void> => {
      const record = await this.users.findRecordByEmail(email);
      if (record === undefined) return;

      const token = await this.tokens.issue(record.id, PASSWORD_RESET, PASSWORD_RESET_LINK.ttlMs);
      const url = `${frontUrl(this.config)}${PASSWORD_RESET_LINK.path}?token=${token}`;

      await this.mail.send(passwordResetEmail(record.email, url, record.locale));
    });
  }

  /** Spends the link and sets the new password. Every session signed before now
   *  stops working, which is the point: a reset exists for the case where
   *  somebody else is already inside. */
  async reset(token: string, password: string): Promise<User> {
    // A made-up token is refused before any hashing: scrypt is the slow step and
    // a request with a well-formed random token must not get it for free.
    if (!(await this.tokens.isLive(token, PASSWORD_RESET))) throw this.invalidLink();

    // Hashed before the link is spent: scrypt must not keep a transaction open
    // while it runs.
    const passwordHash = await this.passwords.hash(password);

    // Spent in the same transaction that sets the password: a failure in
    // between leaves the link usable rather than burnt for nothing.
    const record = await this.tokens.spend(token, PASSWORD_RESET, (userId, executor) =>
      this.users.replacePassword(userId, passwordHash, executor),
    );
    if (record === undefined) throw this.invalidLink();

    // Through the mapper, always: a REST reply serialises whatever object it is
    // handed, and the raw row carries the password hash.
    return this.mapper.toUser(record);
  }

  private invalidLink(): UnauthorizedException {
    return new UnauthorizedException('This link is no longer valid. Ask for a new one.');
  }
}
