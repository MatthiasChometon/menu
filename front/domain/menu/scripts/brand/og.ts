// Draws the link-preview (Open Graph) cards: the shared plate motif plus the
// brand/tagline/lead read from the site's own translations, one per language.
// wrap() is pure and tested (scripts/wrapText); this runner does the render.
//
// Usage: pnpm --dir front og
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { SEO_PUBLIC } from '../../../../infrastructure/asset/scripts/paths';
import { drawCard } from './drawCard';
import { HEIGHT, TRANSLATION_DIR, WIDTH } from './og.constants';

const main = async (): Promise<void> => {
  mkdirSync(SEO_PUBLIC, { recursive: true });
  for (const locale of ['fr', 'en'] as const) {
    const messages = JSON.parse(readFileSync(join(TRANSLATION_DIR, `${locale}.json`), 'utf8')) as {
      menu: { brand: string; tagline: string; pageLead: string };
    };
    const { brand, tagline, pageLead } = messages.menu;
    writeFileSync(join(SEO_PUBLIC, `og-${locale}.png`), await drawCard(brand, tagline, pageLead));
    console.log(`og-${locale}.png (${WIDTH}x${HEIGHT})`);
  }
};

if (process.argv[1]?.endsWith('og.ts')) await main();
