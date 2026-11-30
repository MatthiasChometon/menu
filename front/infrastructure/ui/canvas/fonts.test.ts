import { describe, expect, it } from 'vitest';
import { waitForFonts } from './fonts';

describe('waitForFonts', () => {
  it('resolves even when the fonts never settle cleanly', async () => {
    await expect(waitForFonts()).resolves.toBeUndefined();
  });
});
