/** Ambient throttling and limits of the HTTP layer; named here so none is a magic number. */
export const THROTTLE = {
  // The ambient ceiling every route gets. The sign-in routes narrow it themselves,
  // because that is where guessing pays off and where each attempt costs a scrypt
  // derivation.
  defaultLimit: 120,
  defaultTtlMs: 60_000,
} as const;

export const AUTH_WINDOW_MS = 900_000;
export const AUTH_ATTEMPTS = 10;
export const GOOGLE_ATTEMPTS = 20;

// A JSON API for two people: no request has any business being large, and the
// default megabyte is a free amplification budget for anyone flooding us.
export const BODY_LIMIT_BYTES = 128 * 1024;

// Photographs arrive as multipart, which the JSON body limit above does not
// govern. Eight megabytes is a phone photograph with room to spare, and one
// file per request: the server converts and shrinks it, so nothing large is
// ever kept.
export const UPLOAD_LIMITS = { fileSize: 8 * 1024 * 1024, files: 1 } as const;

export const DEV_ORIGINS = ['http://localhost:3777', 'http://localhost:3778'];

// Only meaningful over HTTPS, and the platform terminates TLS for us.
export const HSTS_MAX_AGE_SECONDS = 15_552_000;

// Neither Fastify nor Node bounds how long a handler may run: `requestTimeout`
// only covers receiving the request, and the connection timeout is off. A stuck
// query or a slow photograph conversion would hold the request until the proxy
// gave up. Generous for the slowest honest route (an 8 MB photograph), short
// enough to free the request before the host's own deadline.
export const REQUEST_TIMEOUT_MS = 30_000;

// Address used when a request carries neither header nor socket address.
export const UNIDENTIFIED_CALLER = 'unidentified';

// Only the entry points of a GraphQL operation are logged: a field resolver runs
// under the same interceptor, and one line per nested field would drown the log.
export const ROOT_TYPES: ReadonlySet<string> = new Set(['Query', 'Mutation', 'Subscription']);

// What a server answers when it is overloaded or asks to come back later, and
// nothing else: a 500 is a bug that will answer the same again, a 4xx a refusal.
export const TRANSIENT_STATUSES: ReadonlySet<number> = new Set([408, 429, 502, 503, 504]);

export const DEFAULT_RETRY = { maxAttempts: 3, baseDelayMs: 200, maxDelayMs: 2000 } as const;
