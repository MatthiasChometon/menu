// Works out what is left in the pantry after the week and deducts it from the
// next order: whole packs are bought but only the need is used, so the surplus
// carries over. Needs come from the menu domain, keep/leftover from
// domain/order/composables; this runner reads carrefour-products.json and prints.
//
// Usage:
//   pnpm --dir front pantry --preview   # what will be left, writing nothing
//   pnpm --dir front pantry --update    # write domain/menu/content/pantry.json
//   pnpm --dir front pantry --show      # the currently recorded stock
import { writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { latestMenu } from '../../menu/scripts/loader';
import { PANTRY } from './constants';
import { pantryRows } from './pantryRows';
import { printRows, showStock } from './printPantry';
import type { PantryRow } from './scripts.type';

const savePantry = (rows: PantryRow[], week: string): void => {
  const kept = rows.filter((row): boolean => row.keeps && row.left > 0);
  const items = Object.fromEntries(kept.map((row): [string, number] => [row.food.id, row.left]));
  writeFileSync(PANTRY, JSON.stringify({ afterWeek: week, items }, null, 2) + '\n', 'utf8');
  console.log(`\n${kept.length} produits enregistres dans domain/menu/content/pantry.json`);
};

const main = (): number => {
  const { values } = parseArgs({
    options: {
      preview: { type: 'boolean', default: false },
      update: { type: 'boolean', default: false },
      show: { type: 'boolean', default: false },
    },
  });

  if (values.show) return showStock();

  const menu = latestMenu();
  const rows = pantryRows();
  printRows(rows, menu.weekOf);

  if (values.update) savePantry(rows, menu.weekOf);

  return 0;
};

if (process.argv[1]?.endsWith('pantry.ts')) process.exit(main());
