import type { Aisle } from '../../menu/types/food.type';
import type { Menu } from '../../menu/types/week.type';
import { AISLE_LABELS } from '../../menu/scripts/labels';
import type { OrderLine } from '../types/order.type';
import { describeOrderLine } from './describeOrderLine';
import type { OrderRecord } from './scripts.type';

export const printOrderList = (
  menu: Menu,
  lines: OrderLine[],
  already: OrderRecord | undefined,
): void => {
  const total = lines.reduce((sum, line): number => sum + line.price, 0);
  console.log(`SEMAINE ${menu.weekOf} — ${lines.length} articles — ~${Math.round(total)} EUR`);
  if (already !== undefined) console.log(`!! DEJA COMMANDE le ${already.orderedAt}`);

  let aisle: Aisle | undefined;
  for (const line of lines) {
    if (line.food.aisle !== aisle) {
      aisle = line.food.aisle;
      console.log(`\n[${AISLE_LABELS[aisle]}]`);
    }
    console.log(`  ${line.food.name.fr.padEnd(30)} ${describeOrderLine(line)}`);
  }
};
