import { Field, ObjectType } from '@nestjs/graphql';
import { PlannedDay } from './planned-day.model';

@ObjectType({
  description:
    'A week composed by its owner. Only the choices are kept: the grammes follow from the profile, so storing them would freeze figures that must move with it.',
})
export class WeekPlan {
  @Field(() => String, { description: 'The Monday of the week, YYYY-MM-DD.' })
  weekOf!: string;

  @Field(() => [PlannedDay])
  days!: PlannedDay[];

  @Field(() => String)
  updatedAt!: string;
}
