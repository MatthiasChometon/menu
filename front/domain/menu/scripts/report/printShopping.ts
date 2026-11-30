import { useCatalogBuilder } from '../../composables/useCatalogBuilder';
import type { Menu } from '../../types/week.type';
import { AISLE_LABELS, RULE } from '../labels';

const { aisleOrder } = useCatalogBuilder();

export const printShopping = (menu: Menu): void => {
  console.log('\n' + RULE);
  console.log('LISTE DE COURSES');
  console.log(RULE);

  for (const aisle of aisleOrder) {
    const lines = menu.shoppingList.filter((line): boolean => line.food.aisle === aisle);
    if (lines.length === 0) continue;

    console.log(`\n[${AISLE_LABELS[aisle]}]`);
    for (const line of lines) {
      const unit = line.food.unit === 'ml' ? 'L' : 'kg';
      const quantity =
        line.grams >= 1000
          ? `${(line.grams / 1000).toFixed(2)} ${unit}`
          : `${line.grams} ${line.food.unit}`;
      console.log(
        `  ${line.food.name.fr.padEnd(32)} ${quantity.padStart(9)}   ~${line.price.toFixed(2)} EUR`,
      );
    }
  }
};
