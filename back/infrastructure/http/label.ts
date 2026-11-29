import { ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { ROOT_TYPES } from './constants';

// The operation name (`Mutation.signIn`); the variables and the body are never
// looked at. REST requests are logged by `logResponses`, which also sees what a
// guard or the throttler refused.
export const labelOf = (context: ExecutionContext): string | undefined => {
  if (context.getType<string>() !== 'graphql') return undefined;

  const info = GqlExecutionContext.create(context).getInfo<{
    parentType: { name: string };
    fieldName: string;
  }>();

  return ROOT_TYPES.has(info.parentType.name)
    ? `${info.parentType.name}.${info.fieldName}`
    : undefined;
};
