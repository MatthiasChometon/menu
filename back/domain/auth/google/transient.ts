import { isAxiosError } from 'axios';
import { isTransientStatus, retryAfterMs } from '../../../infrastructure/http/backoff';
import type { Transient } from '../../../infrastructure/http/retry.type';

// A reply we never got (timeout, connection reset) or one asking to come back
// later. Not a refusal, so worth asking again.
export const transientOf = (error: unknown): Transient | undefined => {
  if (!isAxiosError(error)) return undefined;
  if (error.response === undefined) return {};
  if (!isTransientStatus(error.response.status)) return undefined;

  return { retryAfterMs: retryAfterMs(error.response.headers['retry-after']) };
};
