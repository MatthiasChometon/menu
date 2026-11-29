import { Field, ID, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { CustomRecipeInput } from './custom-recipe.input';

@InputType()
export class UpdateCustomRecipeInput extends CustomRecipeInput {
  @Field(() => ID)
  @IsUUID()
  id!: string;
}
