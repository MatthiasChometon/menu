import { ArgsType, Field, InputType, Int } from '@nestjs/graphql';
import { IsEnum, IsInt, Max, Min } from 'class-validator';
import { Appetite } from './enum/appetite';
import { DailyActivity } from './enum/daily-activity';
import { Goal } from './enum/goal';
import { Sex } from './enum/sex';
import { StarchQuality } from './enum/starch-quality';
import { TrainingType } from './enum/training-type';
import { profileConstraints } from './constants';

const {
  minAge,
  maxAge,
  minHeightCm,
  maxHeightCm,
  minWeightKg,
  maxWeightKg,
  maxTrainingDaysPerWeek,
  minKcalDelta,
  maxKcalDelta,
} = profileConstraints();

@InputType()
export class MeasurementsInput {
  @Field(() => Sex)
  @IsEnum(Sex)
  sex!: Sex;

  @Field(() => Int)
  @IsInt()
  @Min(minAge)
  @Max(maxAge)
  age!: number;

  @Field(() => Int)
  @IsInt()
  @Min(minHeightCm)
  @Max(maxHeightCm)
  heightCm!: number;

  @Field(() => Int)
  @IsInt()
  @Min(minWeightKg)
  @Max(maxWeightKg)
  weightKg!: number;

  @Field(() => DailyActivity)
  @IsEnum(DailyActivity)
  dailyActivity!: DailyActivity;

  @Field(() => Int, { description: 'Training sessions in a normal week.' })
  @IsInt()
  @Min(0)
  @Max(maxTrainingDaysPerWeek)
  trainingDaysPerWeek!: number;

  @Field(() => TrainingType)
  @IsEnum(TrainingType)
  trainingType!: TrainingType;

  @Field(() => StarchQuality)
  @IsEnum(StarchQuality)
  starchQuality!: StarchQuality;

  @Field(() => Appetite)
  @IsEnum(Appetite)
  appetite!: Appetite;

  @Field(() => Goal)
  @IsEnum(Goal)
  goal!: Goal;
}

@ArgsType()
export class AdjustNutritionTargetsArgs {
  @Field(() => Int, {
    description: 'How many kcal to add to (or, if negative, subtract from) the daily target.',
  })
  @IsInt()
  @Min(minKcalDelta)
  @Max(maxKcalDelta)
  deltaKcal!: number;
}
