import { bench, describe } from 'vitest';
import { Appetite } from './enum/appetite';
import { DailyActivity } from './enum/daily-activity';
import { Goal } from './enum/goal';
import { Sex } from './enum/sex';
import { StarchQuality } from './enum/starch-quality';
import { TrainingType } from './enum/training-type';
import { NutritionTargetsService } from './targets.service';

const service = new NutritionTargetsService();

const measurements = {
  sex: Sex.MALE,
  age: 30,
  heightCm: 180,
  weightKg: 80,
  dailyActivity: DailyActivity.SEATED,
  trainingDaysPerWeek: 4,
  trainingType: TrainingType.STRENGTH,
  starchQuality: StarchQuality.MIXED,
  appetite: Appetite.AVERAGE,
  goal: Goal.GAIN_MUSCLE,
};

// Run on every household read, once per member.
describe('nutrition targets', () => {
  bench('calculate for one person', () => {
    service.calculate(measurements);
  });

  bench('calculate for a household of twelve', () => {
    for (let member = 0; member < 12; member += 1) service.calculate(measurements, member);
  });
});
