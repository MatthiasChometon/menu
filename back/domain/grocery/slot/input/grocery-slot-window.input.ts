import { Field, InputType, Int } from '@nestjs/graphql';
import { IsInt, Max, Min } from 'class-validator';
import { slotConstraints } from '../utils';

@InputType()
export class GrocerySlotWindowInput {
  @Field(() => Int)
  @IsInt()
  @Min(1)
  @Max(7)
  weekday!: number;

  @Field(() => Int)
  @IsInt()
  @Min(0)
  @Max(slotConstraints().minutesInADay)
  startMinute!: number;

  @Field(() => Int)
  @IsInt()
  @Min(0)
  @Max(slotConstraints().minutesInADay)
  endMinute!: number;
}
