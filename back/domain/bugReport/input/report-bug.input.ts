import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsEnum, IsString, MaxLength, MinLength, ValidateNested } from 'class-validator';
import { MESSAGE_LENGTH } from '../constants';
import { BugSeverity } from '../enum';
import { BugContextInput } from './bug-context.input';

@InputType()
export class ReportBugInput {
  @Field(() => BugSeverity)
  @IsEnum(BugSeverity)
  severity!: BugSeverity;

  @Field(() => String, { description: 'What went wrong, in the reader own words.' })
  @IsString()
  @MinLength(MESSAGE_LENGTH.min)
  @MaxLength(MESSAGE_LENGTH.max)
  message!: string;

  @Field(() => BugContextInput)
  @ValidateNested()
  @Type(() => BugContextInput)
  context!: BugContextInput;
}
