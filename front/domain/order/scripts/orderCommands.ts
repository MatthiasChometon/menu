import { existsSync, writeFileSync } from 'node:fs';
import type { Menu } from '../../menu/types/week.type';
import { readContent } from '../../../infrastructure/asset/scripts/content';
import type { OrderLine } from '../types/order.type';
import { ORDERS } from './constants';
import type { OrderRecord, OrdersFile } from './scripts.type';

export const loadOrders = (): OrdersFile =>
  existsSync(ORDERS) ? readContent<OrdersFile>('orders.json') : { orders: [] };

export const checkOrdered = (menu: Menu, already: OrderRecord | undefined): number => {
  console.log(
    already === undefined
      ? `NON_COMMANDE ${menu.weekOf}`
      : `DEJA_COMMANDE ${menu.weekOf} le ${already.orderedAt} chez ${already.store}`,
  );
  return already === undefined ? 0 : 1;
};

export const printHistory = (orders: OrdersFile): number => {
  if (orders.orders.length === 0) console.log('aucune commande enregistree');
  for (const order of orders.orders) {
    console.log(`${order.weekOf} — ${order.orderedAt} — ${order.store} — ${order.items} articles`);
  }
  return 0;
};

export const recordOrder = (
  menu: Menu,
  lines: OrderLine[],
  orders: OrdersFile,
  store: string,
): number => {
  if (orders.orders.some((order): boolean => order.weekOf === menu.weekOf)) {
    console.log(`deja enregistre: ${menu.weekOf}`);
    return 0;
  }
  orders.orders.push({
    weekOf: menu.weekOf,
    orderedAt: menu.weekOf,
    store,
    items: lines.length,
  });
  orders.orders.sort((left, right): number => right.weekOf.localeCompare(left.weekOf));
  writeFileSync(ORDERS, JSON.stringify(orders, null, 2) + '\n', 'utf8');
  console.log(`enregistre: ${menu.weekOf} (${lines.length} articles)`);
  return 0;
};
