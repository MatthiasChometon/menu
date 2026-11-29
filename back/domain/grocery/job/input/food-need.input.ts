import { Field, InputType, Int } from '@nestjs/graphql';
import { IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { jobConstraints } from '../utils';

@InputType({ description: 'How much of one food the week calls for.' })
export class FoodNeedInput {
  @Field()
  @IsString()
  @MaxLength(jobConstraints().foodIdMaxLength)
  foodId!: string;

  @Field(() => Int, { description: 'Grams or millilitres over the whole week.' })
  @IsInt()
  @Min(0)
  grams!: number;

  @Field({ nullable: true, description: 'How the menu names this food.' })
  @IsOptional()
  @IsString()
  @MaxLength(jobConstraints().labelMaxLength)
  label?: string;
}
