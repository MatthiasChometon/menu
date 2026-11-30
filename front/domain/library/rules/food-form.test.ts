import { describe, expect, it } from 'vitest';
import type { CustomFood } from '../../customCatalog/types/customCatalog.type';
import { blankDraft, draftOf, isFoodValid, isMacroValid, isNameValid } from './food-form';

const limits = { maxNameLength: 10, maxKcal: 950, maxMacro: 100, maxPricePerKg: 500 };

describe('the blank food sheet', () => {
  it('is all zeroes with no name', () => {
    expect(blankDraft()).toEqual({
      name: '',
      kcal: 0,
      protein: 0,
      fat: 0,
      carbs: 0,
      fiber: 0,
      pricePerKg: 0,
    });
  });

  it('opens an edited food with a copy of its own values', () => {
    const food = { ...blankDraft(), id: 'f1', name: 'Tofu' } as CustomFood;
    const draft = draftOf(food);

    expect(draft).toEqual(food);
    expect(draft).not.toBe(food);
    expect(draftOf(undefined)).toEqual(blankDraft());
  });
});

describe('the validity of the food sheet', () => {
  it('needs a name within the limit once trimmed', () => {
    expect(isNameValid('  ', 10)).toBe(false);
    expect(isNameValid(' Tofu ', 10)).toBe(true);
    expect(isNameValid('12345678901', 10)).toBe(false);
  });

  it('accepts a value from zero to its maximum', () => {
    expect(isMacroValid(0, 100)).toBe(true);
    expect(isMacroValid(100, 100)).toBe(true);
    expect(isMacroValid(-1, 100)).toBe(false);
    expect(isMacroValid(101, 100)).toBe(false);
  });

  it('checks each field against its own maximum', () => {
    const valid = { ...blankDraft(), name: 'Tofu' };

    expect(isFoodValid(valid, limits)).toBe(true);
    expect(isFoodValid({ ...valid, name: '' }, limits)).toBe(false);
    expect(isFoodValid({ ...valid, kcal: 951 }, limits)).toBe(false);
    expect(isFoodValid({ ...valid, protein: 101 }, limits)).toBe(false);
    expect(isFoodValid({ ...valid, fiber: -1 }, limits)).toBe(false);
    expect(isFoodValid({ ...valid, pricePerKg: 501 }, limits)).toBe(false);
  });
});
