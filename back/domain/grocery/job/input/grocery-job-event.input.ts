import { Field, ID, InputType } from '@nestjs/graphql';
import { IsEnum, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { GroceryJobEventKind } from '../../enum';
import { jobConstraints } from '../utils';

@InputType({ description: 'What a run reports as it works.' })
export class GroceryJobEventInput {
  @Field(() => ID, {
    nullable: true,
    description:
      'Chosen by the browser, one per event. Sending the same one again (a retry after a lost answer) returns the event already recorded instead of adding a second.',
  })
  @IsOptional()
  @IsUUID()
  eventId?: string;

  @Field(() => GroceryJobEventKind)
  @IsEnum(GroceryJobEventKind)
  kind!: GroceryJobEventKind;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(jobConstraints().foodIdMaxLength)
  foodId?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(jobConstraints().labelMaxLength)
  label?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(jobConstraints().detailMaxLength)
  detail?: string;
}
