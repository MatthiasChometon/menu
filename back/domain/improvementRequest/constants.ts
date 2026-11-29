export const DURATION_MS = {
  hour: 60 * 60 * 1000,
  day: 24 * 60 * 60 * 1000,
};

// The cap is on the announcements, never on the ideas: a row costs nothing, an
// email that pulls someone out of what they were doing costs a great deal.
// Somebody bursting with suggestions still gets every one saved and every one
// on the screen; only the notices past the fourth of an hour go quiet.
export const NOTICE_CAPS = {
  perHour: 3,
  perDay: 10,
};

// Long enough to be an idea, short enough that the column cannot be used as
// storage. "A dark mode" is ten characters and is a real request.
export const MESSAGE_LENGTH = { min: 10, max: 2000 };

// The browser fills these in. Still validated: they arrive from a client, and a
// client is never a reason to trust a string.
export const CONTEXT_MAX_LENGTH = { page: 400, userAgent: 400, viewport: 64, locale: 32 };
