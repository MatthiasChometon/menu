import { Appetite } from './enum/appetite';
import { DailyActivity } from './enum/daily-activity';
import { Goal } from './enum/goal';
import { Sex } from './enum/sex';
import { StarchQuality } from './enum/starch-quality';
import { TrainingType } from './enum/training-type';

export type Measurements = {
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  dailyActivity: DailyActivity;
  trainingDaysPerWeek: number;
  trainingType: TrainingType;
  starchQuality: StarchQuality;
  appetite: Appetite;
  goal: Goal;
};

/** A stored profile: the answers, plus the manual kcal nudge on top of them. */
export type ProfileRecord = Measurements & { kcalAdjustmentKcal: number };
