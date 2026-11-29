import { Field, InputType, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { GroceryJobOutcome } from '../../enum';
import { jobConstraints } from '../utils';
import { GroceryObservationInput } from './grocery-observation.input';

@InputType({ description: 'What a run found once it was done.' })
export class GroceryJobOutcomeInput {
  @Field(() => GroceryJobOutcome)
  @IsEnum(GroceryJobOutcome)
  outcome!: GroceryJobOutcome;

  @Field(() => Int, { nullable: true, description: 'Groceries only, in cents.' })
  @IsOptional()
  @IsInt()
  @Min(0)
  productsCents?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(0)
  deliveryFeesCents?: number;

  @Field(() => Int, {
    nullable: true,
    description: 'Still missing to reach the shop order minimum. Above zero, it cannot be ordered.',
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  shortOfMinimumCents?: number;

  // What never made it into the basket. It must not be counted into the
  // cupboard, or the next order would skip buying it again.
  @Field(() => [String], { defaultValue: [] })
  @IsArray()
  @IsString({ each: true })
  @MaxLength(jobConstraints().foodIdMaxLength, { each: true })
  @ArrayMaxSize(jobConstraints().maxNeedsPerJob)
  missingFoodIds!: string[];

  // What the shop charged and, for a substitute, what it holds. This is what
  // keeps the reference from drifting further from the shelves every month.
  @Field(() => [GroceryObservationInput], { defaultValue: [] })
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayMaxSize(jobConstraints().maxNeedsPerJob)
  @Type(() => GroceryObservationInput)
  observations!: GroceryObservationInput[];
}
