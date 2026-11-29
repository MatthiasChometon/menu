import { Field, InputType } from '@nestjs/graphql';
import { IsEnum, IsString, Matches } from 'class-validator';
import { RECIPE_ID } from '../constants';
import { PlannedMealSlot } from '../enum';

@InputType()
export class PlannedMealInput {
  @Field(() => PlannedMealSlot)
  @IsEnum(PlannedMealSlot)
  slot!: PlannedMealSlot;

  @Field(() => String)
  @IsString()
  @Matches(RECIPE_ID, { message: 'recipeId must be a plain recipe identifier.' })
  recipeId!: string;
}
