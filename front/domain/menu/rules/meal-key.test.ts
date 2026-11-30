import { describe, expect, it } from 'vitest';
import { mealKey } from './meal-key';

describe('mealKey', () => {
  it('joins the day and the slot', () => {
    expect(mealKey('monday', 'lunch')).toBe('monday:lunch');
  });
});
