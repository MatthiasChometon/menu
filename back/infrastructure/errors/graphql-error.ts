import { unwrapResolverError } from '@apollo/server/errors';
import { HttpException } from '@nestjs/common';
import type { GraphQLFormattedError } from 'graphql';
import { codeOfStatus } from './code-of-status';
import { withoutLeakedMessage } from './leaked-message';

// Gives every error thrown by a resolver or a guard a stable `extensions.code`
// a client can switch on. Replaces the driver's own mapping (which knew four
// statuses and called the rest INTERNAL_SERVER_ERROR) so a 404 or a 409 is not
// indistinguishable from a crash. Errors that are not HttpExceptions (parse and
// validation errors of the query itself, the rate limiter) already carry a code.
export const formatGraphqlError = (
  formatted: GraphQLFormattedError,
  error: unknown,
): GraphQLFormattedError => {
  const original = unwrapResolverError(error);
  if (!(original instanceof HttpException)) return withoutLeakedMessage(formatted);

  return {
    ...formatted,
    message: original.message,
    extensions: {
      ...formatted.extensions,
      code: codeOfStatus(original.getStatus()),
      // What the exception chose to tell the client, e.g. the list of fields a
      // validation pipe rejected.
      originalError: original.getResponse(),
    },
  };
};
