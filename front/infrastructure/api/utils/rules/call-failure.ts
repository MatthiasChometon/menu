import { isTransientStatus } from '../backoff';
import type { CallOptions } from '../apiInterceptors.type';
import { PAYLOAD_METHODS } from '../constants';

// Only the path: a query string can carry a token or an address.
export const pathOf = (request: unknown): string => {
  const raw = typeof request === 'string' ? request : (request as Request | undefined)?.url;
  const text = raw ?? '';

  try {
    return new URL(text, 'http://placeholder.invalid').pathname;
  } catch {
    return text.split('?')[0] ?? '';
  }
};

// What ofetch retries by itself: a read (never a write) once more, on the
// project's transient statuses only (`retryStatusCodes`, see the api plugin). A
// call about to be retried has not failed yet; only the attempt that does is
// worth reporting. ofetch counts a missing answer as a 500, which is not transient.
export const willBeRetried = (options: CallOptions, status: number | undefined): boolean => {
  if (options === undefined || options.retry === false) return false;

  const remaining =
    typeof options.retry === 'number'
      ? options.retry
      : PAYLOAD_METHODS.has((options.method ?? 'GET').toUpperCase())
        ? 0
        : 1;

  return remaining > 0 && isTransientStatus(status ?? 500);
};

export const isUnexpectedStatus = (status: number | undefined): boolean =>
  status === undefined || status >= 500;
