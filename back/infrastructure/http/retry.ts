import { backoffDelay } from './backoff';
import { DEFAULT_RETRY } from './constants';
import type { RetryOptions, Transient } from './retry.type';

// Not shared with the front/extension backoff helper on purpose: the back is its
// own deployable with no shared package, and the copy is ~20 lines.
const DEFAULTS: RetryOptions = {
  ...DEFAULT_RETRY,
  random: Math.random,
  sleep: (ms: number): Promise<void> =>
    new Promise((resolve): void => {
      setTimeout(resolve, ms);
    }),
};

// Runs an idempotent operation again while it fails with a transient error.
// `classify` answers whether a failure is worth another try; anything else, and
// the last attempt's failure, is thrown as it came. Never wrap a call that has an
// effect the second time (a single-use code, a mail): the caller decides.
export const retryTransient = async <T>(
  operation: () => Promise<T>,
  classify: (error: unknown) => Transient | undefined,
  overrides: Partial<RetryOptions> = {},
): Promise<T> => {
  const options = { ...DEFAULTS, ...overrides };

  for (let attempt = 0; ; attempt += 1) {
    try {
      return await operation();
    } catch (error: unknown) {
      const transient = classify(error);
      const isLastAttempt = attempt + 1 >= options.maxAttempts;
      const asksTooLong = (transient?.retryAfterMs ?? 0) > options.maxDelayMs;
      if (transient === undefined || isLastAttempt || asksTooLong) throw error;

      await options.sleep(Math.max(transient.retryAfterMs ?? 0, backoffDelay(attempt, options)));
    }
  }
};
