import fastifyCookie from '@fastify/cookie';
import helmet from '@fastify/helmet';
import fastifyMultipart from '@fastify/multipart';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFastifyApplication } from '@nestjs/platform-fastify';
import { HSTS_MAX_AGE_SECONDS, UPLOAD_LIMITS } from './constants';
import { allowedOrigins } from './cors';
import { logResponses } from './request-log.hook';

// Everything main.ts does to the app, in one place, so the e2e suite drives the
// very same server: a contract test against a differently-wired app proves
// nothing about what ships.
export const configureApp = async (app: NestFastifyApplication): Promise<void> => {
  enableCorsForAllowedOrigins(app);
  await registerSecurityHeaders(app);
  useValidation(app);
  logResponses(app.getHttpAdapter().getInstance());
  await app.register(fastifyCookie);
  await registerUploads(app);
};

// An allowlist, not a reflection: `origin: true` echoes whatever origin asks,
// which combined with credentials lets any site read authenticated answers.
const enableCorsForAllowedOrigins = (app: NestFastifyApplication): void => {
  app.enableCors({
    origin: allowedOrigins(app.get(ConfigService)),
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
  });
};

const registerSecurityHeaders = async (app: NestFastifyApplication): Promise<void> => {
  await app.register(helmet, {
    // This host serves JSON, never a page: the strictest policy is also the
    // correct one, and it costs nothing.
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'none'"],
        formAction: ["'none'"],
      },
    },
    crossOriginResourcePolicy: { policy: 'same-site' },
    referrerPolicy: { policy: 'no-referrer' },
    hsts: { maxAge: HSTS_MAX_AGE_SECONDS, includeSubDomains: true },
  });
};

const useValidation = (app: NestFastifyApplication): void => {
  app.useGlobalPipes(
    new ValidationPipe({
      // Drops anything the DTO does not declare, so a crafted body cannot reach
      // a column it was never meant to touch.
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
};

const registerUploads = async (app: NestFastifyApplication): Promise<void> => {
  await app.register(fastifyMultipart, { limits: UPLOAD_LIMITS });
};
