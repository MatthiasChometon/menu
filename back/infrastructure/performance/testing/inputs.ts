import { MEASUREMENTS } from './constants';

export const foodInput = (index: number): object => ({
  name: `Food ${index}`,
  kcal: 120 + (index % 40),
  protein: 10,
  fat: 5,
  carbs: 12,
  fiber: 2,
  pricePerKg: 8,
});

export const recipeInput = (index: number, foodIds: string[]): object => ({
  name: `Recipe ${index}`,
  slot: 'MAIN',
  ingredients: foodIds.slice(0, 5).map((foodId): object => ({ foodId, grams: 150 })),
  steps: ['Cut everything.', 'Cook it gently.', 'Serve warm.'],
  prepMinutes: 20,
  batch: index % 2 === 0,
});

export const memberInput = (index: number): object => ({
  ...MEASUREMENTS,
  name: `Member ${index}`,
});

const addDays = (isoDate: string, days: number): string => {
  const moved = new Date(`${isoDate}T00:00:00Z`);
  moved.setUTCDate(moved.getUTCDate() + days);

  return moved.toISOString().slice(0, 10);
};

/** Mondays, a week apart. */
export const weekOfIndex = (index: number): string => addDays('2026-01-05', index * 7);
export const dayOfIndex = (index: number): string => addDays('2015-01-01', index);

const DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
const SLOTS = ['BREAKFAST', 'LUNCH', 'SNACK', 'DINNER', 'POST_WORKOUT'];

export const weekPlanInput = (weekOf: string, recipeIds: string[]): object => ({
  weekOf,
  days: DAYS.map((day, dayIndex): object => ({
    day,
    meals: SLOTS.map((slot, slotIndex): object => ({
      slot,
      recipeId: recipeIds[(dayIndex * 5 + slotIndex) % recipeIds.length] ?? 'brownRice',
    })),
  })),
});

export const needs = (): object[] =>
  ['brownRice', 'oats', 'chicken', 'broccoli', 'eggs', 'olive'].map((foodId): object => ({
    foodId,
    grams: 960,
    label: foodId,
  }));

export const outcome = (): object => ({
  outcome: 'SUCCEEDED',
  productsCents: 4200,
  deliveryFeesCents: 590,
  shortOfMinimumCents: 0,
  missingFoodIds: [],
  observations: [
    { ean: '3560070000011', foodId: 'brownRice', name: 'Brown rice', priceCents: 210, size: 500 },
    { ean: '3560070000028', foodId: 'oats', name: 'Oat flakes', priceCents: 190, size: 500 },
  ],
});
