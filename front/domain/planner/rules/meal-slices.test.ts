import { describe, expect, it } from 'vitest';
import { sliceMeals } from './meal-slices';

describe('sliceMeals', () => {
  it('hands each meal its own consecutive slice', () => {
    const flat = [1, 2, 3, 4, 5].map((grams): FoodQuantity => ({ grams }) as FoodQuantity);

    expect(sliceMeals(flat, [2, 0, 3]).map((slice): number => slice.length)).toEqual([2, 0, 3]);
    expect(sliceMeals(flat, [2, 3])[1]?.[0]?.grams).toBe(3);
  });
});
