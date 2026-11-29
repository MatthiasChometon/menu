import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ArrayMaxSize, IsISO8601, ValidateNested } from 'class-validator';
import { jobConstraints } from '../utils';
import { FoodNeedInput } from './food-need.input';

@InputType({ description: 'Asks for the basket of a week to be filled.' })
export class CreateGroceryJobInput {
  @Field({ description: 'Monday of the week to order, as YYYY-MM-DD.' })
  @IsISO8601()
  weekOf!: string;

  // Worked out by the site, which holds the menu prerendered; the server turns
  // it into products and counts.
  @Field(() => [FoodNeedInput])
  @ValidateNested({ each: true })
  @ArrayMaxSize(jobConstraints().maxNeedsPerJob)
  @Type(() => FoodNeedInput)
  needs!: FoodNeedInput[];
}
