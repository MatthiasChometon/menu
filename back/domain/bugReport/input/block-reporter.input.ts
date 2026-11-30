import { Field, InputType } from '@nestjs/graphql';
import { IsBoolean, IsUUID } from 'class-validator';

@InputType()
export class BlockReporterInput {
  @Field(() => String, { description: 'A report by the account to act on.' })
  @IsUUID()
  reportId!: string;

  @Field(() => Boolean)
  @IsBoolean()
  blocked!: boolean;
}
