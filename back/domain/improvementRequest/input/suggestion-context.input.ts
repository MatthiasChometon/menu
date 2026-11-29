import { Field, InputType } from '@nestjs/graphql';
import { IsString, MaxLength } from 'class-validator';
import { CONTEXT_MAX_LENGTH } from '../constants';

@InputType()
export class SuggestionContextInput {
  @Field(() => String)
  @IsString()
  @MaxLength(CONTEXT_MAX_LENGTH.page)
  page!: string;

  @Field(() => String)
  @IsString()
  @MaxLength(CONTEXT_MAX_LENGTH.userAgent)
  userAgent!: string;

  @Field(() => String)
  @IsString()
  @MaxLength(CONTEXT_MAX_LENGTH.viewport)
  viewport!: string;

  @Field(() => String)
  @IsString()
  @MaxLength(CONTEXT_MAX_LENGTH.locale)
  locale!: string;
}
