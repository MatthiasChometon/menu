import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsEnum, IsString, MaxLength, MinLength, ValidateNested } from 'class-validator';
import { MESSAGE_LENGTH } from '../constants';
import { ImprovementImportance } from '../enum';
import { SuggestionContextInput } from './suggestion-context.input';

@InputType()
export class RequestImprovementInput {
  @Field(() => ImprovementImportance)
  @IsEnum(ImprovementImportance)
  importance!: ImprovementImportance;

  @Field(() => String, { description: 'The idea, in the person own words.' })
  @IsString()
  @MinLength(MESSAGE_LENGTH.min)
  @MaxLength(MESSAGE_LENGTH.max)
  message!: string;

  @Field(() => SuggestionContextInput)
  @ValidateNested()
  @Type(() => SuggestionContextInput)
  context!: SuggestionContextInput;
}
