import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { useCatalogBuilder } from '../../menu/composables/useCatalogBuilder';
import type { Menu } from '../../menu/types/week.type';
import { CONTENT } from '../../../infrastructure/asset/scripts/paths';
import { readContent } from '../../../infrastructure/asset/scripts/content';
import { orderLine } from '../composables/orderLines';
import type { OrderLine } from '../types/order.type';
import type { PantryFile } from './scripts.type';

const { aisleOrder } = useCatalogBuilder();

// Leftover stock only counts for weeks after the one the pantry describes.
const pantryStock = (week: string): Record<string, number> => {
  if (!existsSync(join(CONTENT, 'pantry.json'))) return {};
  const pantry = readContent<PantryFile>('pantry.json');
  if ((pantry.afterWeek ?? '') >= week) return {};
  return pantry.items ?? {};
};

export const weekOrderLines = (menu: Menu): OrderLine[] => {
  const stock = pantryStock(menu.weekOf);
  const raw = readContent<Record<string, { pack?: number }>>('foods.json');
  const packs = Object.fromEntries(
    Object.entries(raw).map(([id, food]): [string, number | undefined] => [id, food.pack]),
  );

  return menu.shoppingList
    .map((line): OrderLine | undefined => orderLine(line.food, line.grams, stock, packs))
    .filter((line): line is OrderLine => line !== undefined)
    .sort(
      (left, right): number =>
        aisleOrder.indexOf(left.food.aisle) - aisleOrder.indexOf(right.food.aisle) ||
        right.price - left.price,
    );
};
