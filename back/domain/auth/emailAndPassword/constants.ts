export const PASSWORD_HASH = {
  saltBytes: 16,
  keyBytes: 64,
  // What a sign-in against an unknown address is checked against: the work is
  // the same as for a real one, the answer is always no.
  decoySalt: '00000000000000000000000000000000',
};
