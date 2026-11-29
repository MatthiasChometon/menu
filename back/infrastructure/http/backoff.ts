import { TRANSIENT_STATUSES } from './constants';
import type { RetryOptions } from './retry.type';

export const isTransientStatus = (status: number): boolean => TRANSIENT_STATUSES.has(status);

// `Retry-After` is either a number of seconds or an HTTP date.
export const retryAfterMs = (header: unknown, now: number = Date.now()): number | undefined => {
  if (typeof header !== 'string' || header.trim() === '') return undefined;

  if (/^\d+$/.test(header.trim())) return Number(header.trim()) * 1000;

  const date = Date.parse(header);
  return Number.isNaN(date) ? undefined : Math.max(0, date - now);
};

// Full jitter: anywhere between nothing and the exponential ceiling, so callers
// that failed together do not come back together.
export const backoffDelay = (
  attempt: number,
  { baseDelayMs, maxDelayMs, random }: Pick<RetryOptions, 'baseDelayMs' | 'maxDelayMs' | 'random'>,
): number => Math.floor(random() * Math.min(maxDelayMs, baseDelayMs * 2 ** attempt));
