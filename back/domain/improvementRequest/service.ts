import { Injectable, Logger } from '@nestjs/common';
import { BackgroundTasks } from '../../infrastructure/background/service';
import { MailService } from '../../infrastructure/mail/service';
import { Admins } from '../auth/admin/admins.service';
import { User } from '../user/model';
import { improvementRequestEmail } from './emails';
import { DURATION_MS, NOTICE_CAPS } from './constants';
import type { RequestImprovementInput } from './input/request-improvement.input';
import { ImprovementRequestRepository } from './repository';
import type { ImprovementRequestRecord } from './type';

@Injectable()
export class ImprovementRequestService {
  private readonly logger = new Logger(ImprovementRequestService.name);

  constructor(
    private readonly requests: ImprovementRequestRepository,
    private readonly admins: Admins,
    private readonly mail: MailService,
    private readonly background: BackgroundTasks,
  ) {}

  async request(
    requester: User,
    input: RequestImprovementInput,
  ): Promise<ImprovementRequestRecord> {
    const record = await this.requests.create(
      requester.id,
      input.importance,
      input.message,
      input.context,
    );

    // Saved first, announced after and in the background: a failure to announce
    // never loses the idea, and a slow mail server never holds the reader waiting.
    // Whether to announce is decided here, before the next idea can change the
    // counts; only the sending itself leaves the request.
    const filedToday = await this.filedTodayIfAnnounced(record, requester);
    if (filedToday !== undefined) {
      this.background.run(
        `Proposition ${record.id} enregistrée mais non annoncée`,
        (): Promise<void> => this.announce(record, requester, filedToday),
      );
    }

    return record;
  }

  /** How many this account filed in 24 h, or undefined when the notice stays quiet. */
  private async filedTodayIfAnnounced(
    record: ImprovementRequestRecord,
    requester: User,
  ): Promise<number | undefined> {
    try {
      return await this.countIfWithinCaps(record, requester);
    } catch (error: unknown) {
      // The idea is saved: not being able to count must not take it back.
      this.logger.error(`Proposition ${record.id} enregistrée mais non comptée`, error);
      return undefined;
    }
  }

  private async countIfWithinCaps(
    record: ImprovementRequestRecord,
    requester: User,
  ): Promise<number | undefined> {
    const now = Date.now();
    const filedToday = await this.requests.countSince(
      requester.id,
      new Date(now - DURATION_MS.day),
    );
    const filedThisHour = await this.requests.countSince(
      requester.id,
      new Date(now - DURATION_MS.hour),
    );

    // Counted including the one just filed, so the fourth of an hour is the
    // first to go unannounced. The idea itself is already safe.
    if (filedThisHour > NOTICE_CAPS.perHour || filedToday > NOTICE_CAPS.perDay) {
      this.logger.warn(
        `Proposition ${record.id} enregistrée sans notification : ${filedToday} en 24 h pour ${requester.email}`,
      );
      return undefined;
    }

    return filedToday;
  }

  private async announce(
    record: ImprovementRequestRecord,
    requester: User,
    filedToday: number,
  ): Promise<void> {
    for (const admin of this.admins.recipients) {
      try {
        await this.mail.send(
          improvementRequestEmail(
            admin,
            record.importance,
            record.message,
            record.context,
            requester.email,
            filedToday,
          ),
        );
      } catch (error) {
        this.logger.error(`Proposition ${record.id} enregistrée mais non annoncée`, error);
      }
    }
  }
}
