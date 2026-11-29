import {
  Controller,
  ForbiddenException,
  Get,
  Query,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { AUTH_WINDOW_MS, GOOGLE_ATTEMPTS } from '../../../infrastructure/http/throttler.module';
import { ConfigService } from '@nestjs/config';
import type { FastifyReply } from 'fastify';
import type { FastifyRequest } from 'fastify';
import { Req } from '@nestjs/common';
import { UserRepository } from '../../user/repository';
import { SessionCookie } from '../currentUser/cookie';
import { AuthService } from '../service';
import { GoogleOAuth } from './service';
import { frontUrl } from '../front-url';
import { plainText } from './plain-text.pipe';
import { landingUrl } from './landing';
import { redirectFromState } from './redirect';
import { EmailAllowlist } from '../allowlist.service';
import { OAUTH_STATE } from './constants';

@Controller('auth/google')
@Throttle({ default: { ttl: AUTH_WINDOW_MS, limit: GOOGLE_ATTEMPTS } })
export class GoogleController {
  constructor(
    private readonly google: GoogleOAuth,
    private readonly users: UserRepository,
    private readonly auth: AuthService,
    private readonly cookie: SessionCookie,
    private readonly config: ConfigService,
    private readonly allowlist: EmailAllowlist,
  ) {}

  @Get()
  start(@Query('redirect') redirect: unknown, @Res() reply: FastifyReply): void {
    // Whatever is not a short path of the site's own (another site, an array,
    // an overlong value) is dropped rather than refused: signing in still works,
    // it just lands on the default page.
    const state = this.google.newState(redirect);

    // Round-tripped through a short-lived cookie and compared on return: this
    // is what stops someone else's authorisation code being fed to our callback.
    reply
      .setCookie(OAUTH_STATE.cookieName, state, {
        httpOnly: true,
        sameSite: 'lax',
        secure: this.config.get<string>('NODE_ENV') === 'production',
        path: '/',
        maxAge: OAUTH_STATE.cookieMaxAgeSeconds,
      })
      // A bare redirect() answers 200 under Fastify, which browsers do not
      // follow; the status has to be explicit.
      .status(302)
      .redirect(this.google.authorisationUrl(state));
  }

  @Get('callback')
  async callback(
    // Google adds parameters of its own (scope, authuser, prompt, iss...), so
    // only the two that matter are read, each checked to be plain text.
    @Query('code', plainText(2048)) code: string | undefined,
    @Query('state', plainText(1024)) state: string | undefined,
    @Req() request: FastifyRequest,
    @Res() reply: FastifyReply,
  ): Promise<void> {
    // Cleared whatever happens next: the state is good for one attempt, and a
    // failed one must not leave it lying around for another.
    reply.setCookie(OAUTH_STATE.cookieName, '', { path: '/', maxAge: 0 });

    const expected = request.cookies[OAUTH_STATE.cookieName];
    if (
      code === undefined ||
      state === undefined ||
      !this.google.isExpectedState(state, expected)
    ) {
      throw new UnauthorizedException('Invalid Google sign-in attempt.');
    }

    const profile = await this.google.profileFromCode(code);
    // Google vouches for the address; the guest list decides whether it may in.
    this.allowlist.assertAllowed(profile.email);

    // Before the upsert, which rewrites the account it finds: somebody shut out
    // gets no session, and nothing about their account changes. Signed in and
    // unable to do anything would be a worse answer than plainly signed out.
    const existing = await this.users.findRecordByEmail(profile.email);
    if (existing?.blockedAt != null) {
      throw new ForbiddenException('This account has been blocked.');
    }

    const { user, isNew } = await this.users.upsertByGoogle(
      profile.sub,
      profile.email,
      profile.name,
    );

    const token = await this.auth.signSession(user.id);

    reply
      .setCookie(this.cookie.name, token, this.cookie.options())
      .status(302)
      .redirect(landingUrl(frontUrl(this.config), isNew, redirectFromState(state)));
  }
}
