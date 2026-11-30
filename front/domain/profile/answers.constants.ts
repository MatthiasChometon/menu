import type { MeasurementsInput } from '#gql';
import { Appetite, DailyActivity, Goal, Sex, StarchQuality, TrainingType } from '#gql/default';

// Sensible middle-of-the-road answers, so nobody faces an empty form. Apart from
// the other constants because it needs the generated enums.
export const createDefaultAnswers = (): MeasurementsInput => ({
  sex: Sex.FEMALE,
  age: 40,
  heightCm: 168,
  weightKg: 65,
  dailyActivity: DailyActivity.SEATED,
  trainingDaysPerWeek: 2,
  trainingType: TrainingType.MIXED,
  starchQuality: StarchQuality.MIXED,
  appetite: Appetite.AVERAGE,
  goal: Goal.MAINTAIN,
});
