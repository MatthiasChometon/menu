import { graphqlDocument as document } from '../../testing/graphql-documents';
import { call } from './call';
import type { Operation } from './operation.type';
import type { Who, World } from './world.type';

const nothing = (): Promise<string> => Promise.resolve('');

export type Variables = (world: World, prepared: string) => object | undefined;

export const graphql = (
  name: string,
  who: Who,
  document: string,
  variables: Variables = (): undefined => undefined,
  prepare: Operation['prepare'] = nothing,
): Operation => ({
  name,
  budget: document.trimStart().startsWith('mutation') ? 'mutation' : 'read',
  prepare,
  run: async (world, prepared): Promise<void> => {
    await call(world, who, document, variables(world, prepared));
  },
});

export const query = (name: string, who: Who, variables?: Variables): Operation =>
  graphql(name, who, document(name), variables);
