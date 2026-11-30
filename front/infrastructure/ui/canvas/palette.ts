import type { CardPalette } from './palette.type';

export const cardCssVar = (name: string, fallback: string): string => {
  if (typeof window === 'undefined') return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value === '' ? fallback : value;
};

// Read fresh at draw time, never cached: the same card has to come out right
// whichever mode the reader happens to be in.
export const cardPalette = (): CardPalette => ({
  canvas: cardCssVar('--canvas', '#eaeee3'),
  surface: cardCssVar('--ui-bg', '#ffffff'),
  border: cardCssVar('--ui-border', '#dde1d4'),
  text: cardCssVar('--ui-text', '#4e5443'),
  textMuted: cardCssVar('--ui-text-muted', '#848b73'),
  textDimmed: cardCssVar('--ui-text-dimmed', '#a7ad97'),
  primary: cardCssVar('--ui-primary', '#235030'),
});
