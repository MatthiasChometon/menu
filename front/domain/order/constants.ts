// Fixed addresses, keys and delays of the auto-basket setup, in one place.

export const SETUP_URLS = {
  // Store pages, placeholders until the listings exist. Edge takes the Chrome one.
  chromeStore: 'https://chromewebstore.google.com/detail/menu-courses-carrefour',
  firefoxStore: 'https://addons.mozilla.org/fr/firefox/addon/menu-courses-carrefour/',
  // The shop itself, not the IAM sign-in page: it signs the reader in when needed,
  // does nothing jarring when they already are, and is the only page the extension
  // reads — so opening it is what turns the Carrefour step green.
  carrefourShop: 'https://www.carrefour.fr/',
} as const;

export const SETUP_STORAGE = {
  // Detecting a Carrefour session by reading its page is best-effort, so the reader
  // can vouch for it too: a confirmation kept on this browser.
  carrefourConfirmedKey: 'menu:carrefour-confirmed',
} as const;

export const SETUP_TIMING = {
  // How often the device list is read again while the page is open: the extension
  // reports as the reader signs in, and the step should tick over without a reload.
  refreshMs: 8000,
} as const;
