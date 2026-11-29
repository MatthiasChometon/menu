import { Field, ObjectType } from '@nestjs/graphql';
import { PlannedDayKey } from '../enum';
import { PlannedMeal } from './planned-meal.model';

@ObjectType({ description: 'What was chosen for one day. Missing meals are simply absent.' })
export class PlannedDay {
  @Field(() => PlannedDayKey)
  day!: PlannedDayKey;

  @Field(() => [PlannedMeal])
  meals!: PlannedMeal[];
}
