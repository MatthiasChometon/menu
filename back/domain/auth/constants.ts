// Spelt out, because "anyone may sign up" and "somebody forgot the guest list"
// look identical at runtime and only one of them is a decision. The star is the
// decision; an empty variable stays a boot failure.
export const OPEN_TO_ALL = '*';

export const SESSION_SECRET = {
  minLength: 32,
  // Values that ship in the example file or read like a placeholder. Any of them
  // on the deployed server means every session token can be forged by anyone who
  // has read the repository.
  knownWeak: ['dev-secret-change-me', 'secret', 'changeme', 'change-me'],
};
