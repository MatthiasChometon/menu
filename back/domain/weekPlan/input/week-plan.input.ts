import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsISO8601,
  IsString,
  Matches,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { MAX_DAYS_PER_WEEK, WEEK_OF_LENGTH } from '../constants';
import { PlannedDayInput } from './planned-day.input';

@InputType()
export class WeekPlanInput {
  @Field(() => String)
  @IsString()
  @MaxLength(WEEK_OF_LENGTH)
  // The shape below fixes the format; strict makes it a day that exists.
  @IsISO8601({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'weekOf must be a YYYY-MM-DD date.' })
  weekOf!: string;

  @Field(() => [PlannedDayInput])
  @IsArray()
  @ArrayMaxSize(MAX_DAYS_PER_WEEK)
  @ValidateNested({ each: true })
  @Type(() => PlannedDayInput)
  days!: PlannedDayInput[];
}
