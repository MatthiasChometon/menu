import { Field, ObjectType } from '@nestjs/graphql';
import { PlannedMealSlot } from '../enum';

@ObjectType({ description: 'One dish chosen for one meal.' })
export class PlannedMeal {
  @Field(() => PlannedMealSlot)
  slot!: PlannedMealSlot;

  @Field(() => String, { description: 'Identifier of a recipe in the site content.' })
  recipeId!: string;
}
