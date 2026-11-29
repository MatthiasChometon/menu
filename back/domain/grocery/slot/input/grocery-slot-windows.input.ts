import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, ValidateNested } from 'class-validator';
import { slotConstraints } from '../utils';
import { GrocerySlotWindowInput } from './grocery-slot-window.input';

// Wrapped rather than passed as a bare list argument: the validation pipe walks
// into a nested input, and does not walk into the elements of an argument
// array — weekday 9 sailed straight through until a test said so.
@InputType()
export class GrocerySlotWindowsInput {
  @Field(() => [GrocerySlotWindowInput])
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayMaxSize(slotConstraints().maxWindows)
  @Type(() => GrocerySlotWindowInput)
  windows!: GrocerySlotWindowInput[];
}
