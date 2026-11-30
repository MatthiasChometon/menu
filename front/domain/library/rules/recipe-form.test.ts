import { describe, expect, it } from 'vitest';
import type { CustomRecipe, CustomRecipeDraft } from '../../customCatalog/types/customCatalog.type';
import type { FoodQuantity } from '../../menu/types/food.type';
import {
  appendedTo,
  blankRow,
  isIngredientsValid,
  isNameValid,
  isPrepMinutesValid,
  isStepsValid,
  removedAt,
  rowsOf,
  stepsOf,
  toDraft,
  trimSteps,
} from './recipe-form';

const recipe = {
  id: 'r1',
  name: 'Poulet',
  slot: 'MAIN',
  ingredients: [{ foodId: 'salmon', grams: 150, extra: 'ignored' }],
  steps: ['Cuire.'],
  prepMinutes: 20,
  batch: false,
} as unknown as CustomRecipe;

const quantity = { food: { id: 'salmon' }, grams: 150 } as FoodQuantity;

describe('the blank sheet', () => {
  it('opens with one empty hundred-gram row and one empty step', () => {
    expect(rowsOf(undefined)).toEqual([{ foodId: undefined, grams: 100 }]);
    expect(stepsOf(undefined)).toEqual(['']);
  });

  it('opens an edited recipe with a copy of its own rows and steps', () => {
    const rows = rowsOf(recipe);
    const steps = stepsOf(recipe);

    expect(rows).toEqual([{ foodId: 'salmon', grams: 150 }]);
    expect(steps).toEqual(['Cuire.']);
    expect(steps).not.toBe(recipe.steps);
  });
});

describe('adding and removing lines', () => {
  it('appends until the maximum, then leaves the list alone', () => {
    const list = ['a', 'b'];

    expect(appendedTo(list, 'c', 3)).toEqual(['a', 'b', 'c']);
    expect(appendedTo(list, 'c', 2)).toBe(list);
  });

  it('removes the line at the index without touching the original', () => {
    const list = ['a', 'b', 'c'];

    expect(removedAt(list, 1)).toEqual(['a', 'c']);
    expect(list).toEqual(['a', 'b', 'c']);
  });

  it('gives each blank row as a new object', () => {
    expect(blankRow()).not.toBe(blankRow());
  });
});

describe('the validity of the sheet', () => {
  it('needs a name within the limit once trimmed', () => {
    expect(isNameValid('  ', 10)).toBe(false);
    expect(isNameValid(' Riz ', 10)).toBe(true);
    expect(isNameValid('12345678901', 10)).toBe(false);
  });

  it('drops blank steps and trims the others', () => {
    expect(trimSteps([' Cuire. ', '   ', ''])).toEqual(['Cuire.']);
  });

  it('needs at least one step, none longer than the limit', () => {
    expect(isStepsValid([], 5)).toBe(false);
    expect(isStepsValid(['abcde'], 5)).toBe(true);
    expect(isStepsValid(['abcdef'], 5)).toBe(false);
  });

  it('needs every row to name a known food and weigh a sensible amount', () => {
    const rows = [{ foodId: 'salmon', grams: 150 }];

    expect(isIngredientsValid(rows, [quantity], 500)).toBe(true);
    expect(isIngredientsValid(rows, [], 500)).toBe(false);
    expect(isIngredientsValid([...rows, blankRow()], [quantity], 500)).toBe(false);
    expect(isIngredientsValid([{ foodId: 'salmon', grams: 0 }], [quantity], 500)).toBe(false);
    expect(isIngredientsValid([{ foodId: 'salmon', grams: 501 }], [quantity], 500)).toBe(false);
  });

  it('accepts a preparation time from zero to the limit', () => {
    expect(isPrepMinutesValid(0, 600)).toBe(true);
    expect(isPrepMinutesValid(600, 600)).toBe(true);
    expect(isPrepMinutesValid(-1, 600)).toBe(false);
    expect(isPrepMinutesValid(601, 600)).toBe(false);
  });
});

describe('the draft sent to the server', () => {
  it('trims the name, keeps only the rows with a food and carries the trimmed steps', () => {
    const draft = toDraft({
      name: ' Poulet ',
      slot: 'MAIN' as CustomRecipeDraft['slot'],
      rows: [{ foodId: 'salmon', grams: 150 }, blankRow()],
      trimmedSteps: ['Cuire.'],
      prepMinutes: 25,
      batch: true,
    });

    expect(draft).toEqual({
      name: 'Poulet',
      slot: 'MAIN' as CustomRecipeDraft['slot'],
      ingredients: [{ foodId: 'salmon', grams: 150 }],
      steps: ['Cuire.'],
      prepMinutes: 25,
      batch: true,
    });
  });
});
