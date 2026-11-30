import { MAX_REDIRECT_BYTES, REDIRECT_STATE } from './constants';

const { placeholderOrigin, separator: SEPARATOR } = REDIRECT_STATE;

// Where a reader asked to sign in should land once Google sends them back. The
// front names the page they were on in `?redirect=`; it travels inside the
// OAuth `state`, so it survives the round trip without a second cookie and is
// covered by the same check that stops a forged callback.
//
// Only a path of the front itself is ever followed: "//host", "/\host",
// "https://host" or "javascript:" would turn the callback into an open redirect.

export const safeRedirectPath = (candidate: unknown): string | undefined => {
  if (typeof candidate !== 'string' || Buffer.byteLength(candidate, 'utf8') > MAX_REDIRECT_BYTES) {
    return undefined;
  }
  if (!candidate.startsWith('/') || candidate.startsWith('//')) return undefined;
  if (
    candidate.includes('\\') ||
    [...candidate].some((character): boolean => character.charCodeAt(0) < 0x20)
  ) {
    return undefined;
  }

  try {
    return new URL(candidate, placeholderOrigin).origin === placeholderOrigin
      ? candidate
      : undefined;
  } catch {
    return undefined;
  }
};

// `<nonce>` alone, or `<nonce>.<redirect as base64url>`: the nonce is hex, so the
// first dot is always the separator, and base64url never contains one.
export const stateCarrying = (nonce: string, redirect: unknown): string => {
  const safe = safeRedirectPath(redirect);

  return safe === undefined
    ? nonce
    : `${nonce}${SEPARATOR}${Buffer.from(safe, 'utf8').toString('base64url')}`;
};

// Read only from a state that has already been matched against the cookie, and
// validated again regardless: a decoded value is as untrusted as a typed one.
export const redirectFromState = (state: string): string | undefined => {
  const separatorIndex = state.indexOf(SEPARATOR);
  if (separatorIndex === -1) return undefined;

  return safeRedirectPath(
    Buffer.from(state.slice(separatorIndex + 1), 'base64url').toString('utf8'),
  );
};
