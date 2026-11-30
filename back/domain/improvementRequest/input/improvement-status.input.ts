import { Field, InputType } from '@nestjs/graphql';
import { IsEnum, IsUUID } from 'class-validator';
import { ImprovementStatus } from '../enum';

@InputType()
export class ImprovementStatusInput {
  @Field(() => String)
  @IsUUID()
  id!: string;

  @Field(() => ImprovementStatus)
  @IsEnum(ImprovementStatus)
  status!: ImprovementStatus;
}
