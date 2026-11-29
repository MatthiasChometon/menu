import { expectPresent, type GraphqlResponse } from '../../testing/e2e-app';
import type { Caller, Who } from './world.type';

/** One GraphQL call that fails loudly: a budget measured on an error proves nothing. */
export const call = async <Data>(
  world: Caller,
  who: Who,
  query: string,
  variables?: object,
): Promise<Data> => {
  const cookie = who === 'reader' || who === 'admin' ? world.cookies[who] : undefined;
  const headers = who === 'device' ? { 'x-grocery-device-token': world.deviceToken } : undefined;
  const response: GraphqlResponse<Data> = await world.api.graphql<Data>(
    query,
    variables,
    cookie,
    headers,
  );
  if (response.errors !== undefined) {
    throw new Error(`${query.trim().slice(0, 70)} failed: ${JSON.stringify(response.errors)}`);
  }

  return expectPresent(response.data, 'the data');
};
