import { ConfigService } from '@nestjs/config';
import { DEV_ORIGINS } from './constants';

export const allowedOrigins = (config: ConfigService): string[] => {
  const configured = (config.get<string>('ALLOWED_ORIGINS') ?? '')
    .split(',')
    .map((origin): string => origin.trim())
    .filter((origin): boolean => origin.length > 0);

  if (configured.length > 0) return configured;

  // Nothing configured means a local checkout: the front dev server and the
  // visual-test preview. A deployment must set the variable.
  const front = config.get<string>('FRONT_URL');
  return front === undefined ? DEV_ORIGINS : [...new Set([...DEV_ORIGINS, front])];
};
