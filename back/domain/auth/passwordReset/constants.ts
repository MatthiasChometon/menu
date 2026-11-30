export const PASSWORD_RESET_LINK = {
  // An hour. Shorter than a verification link, because this one changes a
  // password rather than confirming an address, and because somebody asking for
  // it is at their keyboard right now.
  ttlMs: 60 * 60 * 1000,
  path: '/reinitialisation',
};
