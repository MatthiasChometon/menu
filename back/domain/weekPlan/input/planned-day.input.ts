import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsEnum, ValidateNested } from 'class-validator';
import { MAX_MEALS_PER_DAY } from '../constants';
import { PlannedDayKey } from '../enum';
import { PlannedMealInput } from './planned-meal.input';

@InputType()
export class PlannedDayInput {
  @Field(() => PlannedDayKey)
  @IsEnum(PlannedDayKey)
  day!: PlannedDayKey;

  @Field(() => [PlannedMealInput])
  @IsArray()
  @ArrayMaxSize(MAX_MEALS_PER_DAY)
  @ValidateNested({ each: true })
  @Type(() => PlannedMealInput)
  meals!: PlannedMealInput[];
}
