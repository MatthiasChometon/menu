import { Field, InputType, Int } from '@nestjs/graphql';
import { IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { jobConstraints } from '../utils';

@InputType({ description: 'A product a run actually put in the basket.' })
export class GroceryObservationInput {
  @Field()
  @IsString()
  @MaxLength(jobConstraints().foodIdMaxLength)
  foodId!: string;

  @Field()
  @IsString()
  @MaxLength(jobConstraints().eanMaxLength)
  ean!: string;

  @Field()
  @IsString()
  @MaxLength(jobConstraints().labelMaxLength)
  name!: string;

  @Field(() => Int, { description: 'What one unit cost, in cents.' })
  @IsInt()
  @Min(0)
  priceCents!: number;

  @Field(() => Int, {
    nullable: true,
    description: 'Content of one unit. Only a substitute knows it; a known product keeps its own.',
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  size?: number;
}
