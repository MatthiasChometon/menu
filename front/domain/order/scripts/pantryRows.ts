import { existsSync } from 'node:fs';
import { latestMenu, menuCatalog, needsOf } from '../../menu/scripts/loader';
import { readContent } from '../../../infrastructure/asset/scripts/content';
import { keeps, leftover } from '../composables/pantryStock';
import { PANTRY } from './constants';
import type { PantryFile, PantryRow, Product } from './scripts.type';

export const pantryRows = (): PantryRow[] => {
  const menu = latestMenu();
  const needs = needsOf(menu);
  const { foodOf } = menuCatalog();
  const bought = readContent<Record<string, Product>>('carrefour-products.json');
  const previous = existsSync(PANTRY) ? (readContent<PantryFile>('pantry.json').items ?? {}) : {};

  return Object.entries(bought)
    .filter(([id]): boolean => !id.startsWith('_'))
    .map(([id, product]): PantryRow => {
      const food = foodOf(id);
      if (food === undefined) throw new Error(`aliment '${id}' absent de foods.json`);

      const purchased = product.size * product.units;
      return {
        food,
        purchased,
        used: Math.round(needs[id] ?? 0),
        left: leftover(previous[id] ?? 0, purchased, needs[id] ?? 0),
        keeps: keeps(food),
      };
    })
    .sort(
      (left, right): number => Number(right.keeps) - Number(left.keeps) || right.left - left.left,
    );
};
