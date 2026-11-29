export const VERIFICATION_LINK = {
  // A day. Long enough that a link found the next morning still works, short
  // enough that one left in an old inbox does not.
  ttlMs: 24 * 60 * 60 * 1000,
  path: '/verification',
};
