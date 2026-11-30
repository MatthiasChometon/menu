import { join } from 'node:path';
import { FRONT } from '../../../../infrastructure/asset/scripts/paths';

export const TRANSLATION_DIR = join(FRONT, 'domain', 'menu', 'translation');
export const WIDTH = 1200;
export const HEIGHT = 630;
export const SUPERSAMPLE = 2;

// The Balance palette, so a shared link reads like the app: a warm off-white
// title, a turmeric accent for the tagline, a soft forest tint for the lead —
// no more of the lime the first draft carried.
export const TITLE_COLOUR = '#f7f8f4';
export const TAGLINE_COLOUR = '#e0a94e';
export const LEAD_COLOUR = '#d6ebd9';

// The app's own faces, bundled so the card renders the same on a Linux CI as it
// does here: Instrument Serif for the title (the display face every page heads
// with), Instrument Sans for the rest. System fonts stay as the last resort.
const FONT_DIR = join(FRONT, 'domain', 'menu', 'scripts', 'brand', 'fonts');
export const FONT_CANDIDATES: Record<string, string[]> = {
  serif: [
    join(FONT_DIR, 'InstrumentSerif-Regular.ttf'),
    'C:/Windows/Fonts/segoeui.ttf',
    'C:/Windows/Fonts/arial.ttf',
  ],
  sans: [
    join(FONT_DIR, 'InstrumentSans-Regular.ttf'),
    'C:/Windows/Fonts/segoeui.ttf',
    'C:/Windows/Fonts/arial.ttf',
  ],
};
