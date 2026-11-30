import { cardCssVar, cardPalette } from '../../../infrastructure/ui/canvas/palette';
import type { WeekSharePalette } from '../types/share.type';

export const weekSharePalette = (): WeekSharePalette => ({
  ...cardPalette(),
  energy: {
    protein: cardCssVar('--macro-protein', '#2b683c'),
    carbs: cardCssVar('--macro-carbs', '#9a7212'),
    fat: cardCssVar('--macro-fat', '#a84e2b'),
  },
});
