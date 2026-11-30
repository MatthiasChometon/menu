import type { MicroKey, Micros } from '../types/micros.type';

export const MICRO_KEYS: readonly MicroKey[] = [
  'omega3',
  'vitaminD',
  'iron',
  'zinc',
  'magnesium',
  'calcium',
  'potassium',
  'vitaminC',
];

// Daily targets from the profile: what a 7-day-a-week lifter actually needs,
// not the general population floor.
export const DAILY_TARGETS: Micros = {
  iron: 11,
  zinc: 15,
  magnesium: 450,
  calcium: 1200,
  potassium: 4000,
  vitaminC: 150,
  vitaminD: 50,
  omega3: 2,
};

export const UNITS: Record<MicroKey, string> = {
  iron: 'mg',
  zinc: 'mg',
  magnesium: 'mg',
  calcium: 'mg',
  potassium: 'mg',
  vitaminC: 'mg',
  vitaminD: 'µg',
  omega3: 'g',
};
