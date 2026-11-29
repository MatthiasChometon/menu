import { ConfigService } from '@nestjs/config';
import { underPassenger } from '../../infrastructure/config/runtime';
import { SESSION_SECRET } from './constants';

// Read once, at boot, and loudly: a signing key that is wrong is not something
// to discover from a security report months later.
export const sessionSecret = (config: ConfigService): string => {
  const secret = config.getOrThrow<string>('JWT_SECRET');
  if (!underPassenger()) return secret;

  if (SESSION_SECRET.knownWeak.includes(secret.toLowerCase())) {
    throw new Error('JWT_SECRET is still the example value. Generate a real one before deploying.');
  }
  if (secret.length < SESSION_SECRET.minLength) {
    throw new Error(
      `JWT_SECRET must be at least ${SESSION_SECRET.minLength} characters in production.`,
    );
  }

  return secret;
};
