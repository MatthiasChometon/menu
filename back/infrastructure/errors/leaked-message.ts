import type { GraphQLFormattedError } from 'graphql';
import { FALLBACK_CODE } from './constants';

// What reaches here without being an HttpException either carries a code of its
// own (a malformed query, the rate limiter) or escaped the filter, which guards
// resolvers only — a failure in the context factory, a plugin. The latter has
// no code worth trusting and a message nobody vetted.
export const withoutLeakedMessage = (formatted: GraphQLFormattedError): GraphQLFormattedError => {
  const code = formatted.extensions?.code;
  if (code !== undefined && code !== FALLBACK_CODE) return formatted;

  return {
    ...formatted,
    message: 'Internal server error.',
    extensions: { ...formatted.extensions, code: FALLBACK_CODE },
  };
};
