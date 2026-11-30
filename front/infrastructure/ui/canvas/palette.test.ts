import { afterEach, describe, expect, it } from 'vitest';
import { cardCssVar, cardPalette } from './palette';

afterEach((): void => {
  document.documentElement.style.removeProperty('--ui-primary');
});

describe('cardCssVar', () => {
  it('falls back when the variable is not set', () => {
    expect(cardCssVar('--not-a-variable', '#123456')).toBe('#123456');
  });

  it('reads the variable fresh each time', () => {
    document.documentElement.style.setProperty('--ui-primary', ' #abcdef ');

    expect(cardPalette().primary).toBe('#abcdef');
  });
});
