import { Field, InputType, Int } from '@nestjs/graphql';
import { IsInt, IsString, Matches, Max, Min } from 'class-validator';
import { customRecipeConstraints, FOOD_ID } from '../constants';

const { maxGramsPerIngredient } = customRecipeConstraints();

@InputType()
export class CustomRecipeIngredientInput {
  @Field(() => String)
  @IsString()
  @Matches(FOOD_ID, { message: 'foodId must be a plain food identifier.' })
  foodId!: string;

  @Field(() => Int)
  @IsInt()
  @Min(1)
  @Max(maxGramsPerIngredient)
  grams!: number;
}
