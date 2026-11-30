import { init as initSentry } from '@sentry/vue';

// The two functions the app uses, named. Importing the whole package as a
// namespace (`import('@sentry/vue')`) keeps every export of it in the bundle,
// tracing and replay included; this module is what the lazy chunk is made of.
export { captureException } from '@sentry/vue';

// Only the deployed host ever initialises the client (see the plugin), so every
// event it sends is production's. The tag is added here, in the lazy chunk, to
// keep it out of the script the first paint downloads.
export const init: typeof initSentry = (options) =>
  initSentry({ ...options, environment: 'production' });
