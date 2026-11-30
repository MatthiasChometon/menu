export const CONCURRENCY = 2;

// Slow enough that the browser has finished the real work, short enough that a
// visit of a few seconds still warms the week.
export const START_DELAY_MS = 1200;

// Held back until the reader shows up (first pointer, key or scroll) or, failing
// that, a long quiet period: the first seconds of a visit belong to the page
// itself. Warming started 1.2 s after idle dragged ~3 MB of photographs into
// every first load, which is what the image-weight budget measures.
export const IDLE_FALLBACK_MS = 30000;

export const READER_EVENTS = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
