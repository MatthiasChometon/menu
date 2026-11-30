import type { Food } from '../../menu/types/food.type';

export type PantryFile = { afterWeek?: string; items?: Record<string, number> };

export type OrderRecord = { weekOf: string; orderedAt: string; store: string; items: number };

export type OrdersFile = { orders: OrderRecord[] };

export type Product = { size: number; units: number; name: string };

export type PantryRow = {
  food: Food;
  purchased: number;
  used: number;
  left: number;
  keeps: boolean;
};
