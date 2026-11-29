// A push service that does not answer must not hold the caller: well under
// the time a browser waits for the request that triggered the push.
export const PUSH_TIMEOUT_MS = 5000;
