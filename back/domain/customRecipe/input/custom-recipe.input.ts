import { Field, InputType, Int } from '@nestjs/graphql';
import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { customRecipeConstraints } from '../constants';
import { CustomRecipeSlot } from '../enum';
import { CustomRecipeIngredientInput } from './custom-recipe-ingredient.input';

const { maxNameLength, maxIngredients, maxSteps, maxStepLength, maxPrepMinutes } =
  customRecipeConstraints();

@InputType({ description: 'A recipe to keep alongside the site catalogue.' })
export class CustomRecipeInput {
  // Trimmed before it is judged: a name of three spaces is not a name, and
  // class-validator's emptiness check would let it through untouched.
  @Field()
  @Transform(({ value }): unknown => (typeof value === 'string' ? value.trim() : value))
  @IsNotEmpty()
  @MaxLength(maxNameLength)
  name!: string;

  @Field(() => CustomRecipeSlot)
  @IsEnum(CustomRecipeSlot)
  slot!: CustomRecipeSlot;

  @Field(() => [CustomRecipeIngredientInput])
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(maxIngredients)
  @ValidateNested({ each: true })
  @Type(() => CustomRecipeIngredientInput)
  ingredients!: CustomRecipeIngredientInput[];

  @Field(() => [String])
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(maxSteps)
  @IsString({ each: true })
  @MaxLength(maxStepLength, { each: true })
  steps!: string[];

  @Field(() => Int)
  @IsInt()
  @Min(0)
  @Max(maxPrepMinutes)
  prepMinutes!: number;

  @Field(() => Boolean)
  @IsBoolean()
  batch!: boolean;
}
