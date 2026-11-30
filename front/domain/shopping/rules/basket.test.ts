import { describe, expect, it } from 'vitest';
import {
  activeIdsOf,
  isBasketComplete,
  pickedCountOf,
  pickedPercentOf,
  priceTotalOf,
} from './basket';

const group = (ids: string[], price: number): ShoppingGroup =>
  ({
    aisle: 'produce',
    lines: ids.map((id): unknown => ({ food: { id } })),
    price,
  }) as ShoppingGroup;

describe('the basket', () => {
  it('lists every food then every seasoning still to buy', () => {
    const ids = activeIdsOf(
      [group(['leek', 'carrot'], 3), group(['rice'], 1)],
      [{ id: 'garlic' } as Seasoning],
    );

    expect(ids).toEqual(['leek', 'carrot', 'rice', 'garlic']);
  });

  it('counts only the ticks that are still in the list', () => {
    expect(pickedCountOf(['leek', 'gone'], ['leek', 'rice'])).toBe(1);
  });

  it('is complete once every line is ticked, never when empty', () => {
    expect(isBasketComplete(2, 2)).toBe(true);
    expect(isBasketComplete(2, 1)).toBe(false);
    expect(isBasketComplete(0, 0)).toBe(false);
  });

  it('adds the prices of the aisles', () => {
    expect(priceTotalOf([group([], 3.5), group([], 1.5)])).toBe(5);
    expect(priceTotalOf([])).toBe(0);
  });

  it('turns the ticks into a bar width, empty when nothing is to buy', () => {
    expect(pickedPercentOf(1, 4)).toBe(25);
    expect(pickedPercentOf(0, 0)).toBe(0);
  });
});
