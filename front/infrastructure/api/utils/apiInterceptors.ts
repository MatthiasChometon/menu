import type { CallOptions, FailureHandlers } from './apiInterceptors.type';
import { ANSWERS_401_AS_RESULT } from './constants';
import { isUnexpectedStatus, pathOf, willBeRetried } from './rules/call-failure';

// What the client does with a failed call, in one place so no component and no
// composable carries a copy of it:
//   - a 401 on a signed-in call means the session ended: say so, once, and let
//     whoever owns the session decide what follows;
//   - a failure nobody could have prevented (network down, a 5xx) is reported;
//   - every other answer (a 400, a 404, a 409...) is the caller's to read.

export const createApiInterceptors = ({
  expireSession,
  report,
}: FailureHandlers): {
  onRequestError: (context: { request: unknown; options?: CallOptions; error: Error }) => void;
  onResponseError: (context: {
    request: unknown;
    options?: CallOptions;
    response: { status: number } & object;
  }) => void;
} => ({
  onRequestError: ({ request, options, error }): void => {
    // The reader leaving the page cancels what was in flight: not a failure.
    if (error.name === 'AbortError' || willBeRetried(options, undefined)) return;

    report(`api:network ${pathOf(request)}`, error, error);
  },
  onResponseError: ({ request, options, response }): void => {
    const path = pathOf(request);

    if (willBeRetried(options, response.status)) return;

    if (response.status === 401 && !path.startsWith(ANSWERS_401_AS_RESULT)) {
      expireSession();
      return;
    }

    if (isUnexpectedStatus(response.status)) {
      report(
        `api:${response.status} ${path}`,
        new Error(`${response.status} on ${path}`),
        response,
      );
    }
  },
});
