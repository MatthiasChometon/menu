import { Sex } from '../enum/sex';

export const restingEnergy = (
  sex: Sex,
  age: number,
  heightCm: number,
  weightKg: number,
): number => {
  // Mifflin-St Jeor, the formula that predicts resting expenditure most
  // accurately without a body-fat measurement.
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return sex === Sex.MALE ? base + 5 : base - 161;
};
