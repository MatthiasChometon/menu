import { createHash } from 'node:crypto';

// SHA-256, not scrypt: the token is 32 random bytes, so there is no guessing to
// slow down — only a stored value to make useless if the table ever leaks.
export const digestToken = (token: string): string =>
  createHash('sha256').update(token).digest('hex');
