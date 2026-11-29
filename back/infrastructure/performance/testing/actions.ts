import { expectPresent } from '../../testing/e2e-app';
import { graphqlDocument as document } from '../../testing/graphql-documents';
import { CONTEXT } from './constants';
import { call } from './call';
import { needs, weekOfIndex } from './inputs';
import type { Caller, Created } from './world.type';

/** Queues a run for the week; the oldest waiting one is what the browser takes next. */
export const queueJob = async (world: Caller): Promise<string> => {
  const { createGroceryJob } = await call<{ createGroceryJob: Created }>(
    world,
    'reader',
    document('createGroceryJob'),
    { i: { weekOf: weekOfIndex(1), needs: needs() } },
  );

  return createGroceryJob.id;
};

/** The browser takes the oldest waiting run. */
export const claimJob = async (world: Caller): Promise<string> => {
  const { claimGroceryJob } = await call<{ claimGroceryJob: Created | null }>(
    world,
    'device',
    document('claimGroceryJob'),
  );

  return expectPresent(claimGroceryJob, 'the claimed run').id;
};

export const reportBug = async (world: Caller, index: number): Promise<string> => {
  const { reportBug: bug } = await call<{ reportBug: Created }>(
    world,
    'reader',
    document('reportBug'),
    { i: { severity: 'ANNOYING', message: `The page ${index} is slow to open`, context: CONTEXT } },
  );

  return bug.id;
};

export const requestImprovement = async (world: Caller, index: number): Promise<string> => {
  const { requestImprovement: idea } = await call<{ requestImprovement: Created }>(
    world,
    'reader',
    document('requestImprovement'),
    {
      i: {
        importance: 'WOULD_HELP',
        message: `Idea number ${index} for the app`,
        context: CONTEXT,
      },
    },
  );

  return idea.id;
};
