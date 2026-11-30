// Turns the week's needs into a real drive order: not 960 g of rice but one 1 kg
// bag, aisle-sorted, minus what the pantry still holds. Needs come from the menu
// domain (buildMenu) and the rounding from domain/order/composables; this runner reads
// the files, keeps the order log, and prints.
//
// Usage:
//   pnpm --dir front order            # the list to order
//   pnpm --dir front order --check    # has this week already been ordered?
//   pnpm --dir front order --record   # mark this week as ordered
//   pnpm --dir front order --history  # the weeks already ordered
import { parseArgs } from 'node:util';
import { latestMenu } from '../../menu/scripts/loader';
import { DEFAULT_STORE } from './constants';
import { checkOrdered, loadOrders, printHistory, recordOrder } from './orderCommands';
import { printOrderList } from './printOrderList';
import { weekOrderLines } from './weekOrderLines';

const main = (): number => {
  const { values } = parseArgs({
    options: {
      check: { type: 'boolean', default: false },
      record: { type: 'boolean', default: false },
      history: { type: 'boolean', default: false },
      json: { type: 'boolean', default: false },
      store: { type: 'string', default: DEFAULT_STORE },
    },
  });

  const menu = latestMenu();
  const lines = weekOrderLines(menu);
  const orders = loadOrders();
  const already = orders.orders.find((order): boolean => order.weekOf === menu.weekOf);

  if (values.check) return checkOrdered(menu, already);
  if (values.history) return printHistory(orders);
  if (values.record) return recordOrder(menu, lines, orders, values.store);

  if (values.json) {
    console.log(JSON.stringify({ weekOf: menu.weekOf, lines }, null, 2));
    return 0;
  }

  printOrderList(menu, lines, already);
  return 0;
};

if (process.argv[1]?.endsWith('order.ts')) process.exit(main());
