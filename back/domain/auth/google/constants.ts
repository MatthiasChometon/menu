export const GOOGLE_ENDPOINTS = {
  authorise: 'https://accounts.google.com/o/oauth2/v2/auth',
  token: 'https://oauth2.googleapis.com/token',
  userinfo: 'https://openidconnect.googleapis.com/v1/userinfo',
};

// Not a refusal of the code: Google asking to come back later.
export const TRY_AGAIN_STATUSES: ReadonlySet<number> = new Set([408, 429]);

export const OAUTH_STATE = {
  cookieName: 'oauth_state',
  cookieMaxAgeSeconds: 600,
  nonceBytes: 16,
};

export const CALLBACK_PATH = '/auth/google/callback';

// Where a reader asked to sign in should land once Google sends them back. The
// state carries the UTF-8 bytes of the path in base64url (4 characters for 3
// bytes) after a 32-character nonce and a dot, and the callback refuses a state
// over 1024 characters. 700 bytes give at most 32 + 1 + 934 = 967 characters, so
// a redirect that fits here always fits there; a longer one is dropped (the
// reader lands on the default page), never an error after Google has signed them
// in. Kept in step with front/domain/auth/composables/safeRedirectPath.ts.
export const MAX_REDIRECT_BYTES = 700;

export const REDIRECT_STATE = {
  // A host that can never resolve: only used to check a path stays on its origin.
  placeholderOrigin: 'http://same-origin.invalid',
  separator: '.',
};
