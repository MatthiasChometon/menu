import type { MealPointer } from '../types/flex.type';

export const samePointer = (left: MealPointer, right: MealPointer): boolean =>
  left.day === right.day && left.slot === right.slot;
