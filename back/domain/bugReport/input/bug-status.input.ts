import { Field, InputType } from '@nestjs/graphql';
import { IsEnum, IsUUID } from 'class-validator';
import { BugStatus } from '../enum';

@InputType()
export class BugStatusInput {
  @Field(() => String)
  @IsUUID()
  id!: string;

  @Field(() => BugStatus)
  @IsEnum(BugStatus)
  status!: BugStatus;
}
