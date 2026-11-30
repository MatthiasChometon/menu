import { randomUUID } from 'node:crypto';
import { graphqlDocument as document } from '../../testing/graphql-documents';
import { claimJob, queueJob } from './actions';
import { call } from './call';
import { fresh } from './counter';
import {
  dayOfIndex,
  foodInput,
  memberInput,
  recipeInput,
  weekOfIndex,
  weekPlanInput,
} from './inputs';
import type { World } from './world.type';

export const foodsOfReader = ['brownRice', 'oats', 'chicken'];

const createdId = async (
  world: World,
  document: string,
  field: string,
  variables: object,
): Promise<string> => {
  const data = await call<Record<string, { id: string }>>(world, 'reader', document, variables);

  return data[field]?.id ?? '';
};

export const createFood = (world: World): Promise<string> =>
  createdId(world, document('createCustomFood'), 'createCustomFood', {
    i: foodInput(1000 + fresh()),
  });

export const createRecipe = (world: World): Promise<string> =>
  createdId(world, document('createCustomRecipe'), 'createCustomRecipe', {
    i: recipeInput(1000 + fresh(), foodsOfReader),
  });

export const addWeight = (world: World): Promise<string> =>
  createdId(world, document('addWeightEntry'), 'addWeightEntry', {
    i: { date: dayOfIndex(1000 + fresh()), kg: 79.5 },
  });

export const addMember = (world: World): Promise<string> =>
  createdId(world, document('addHouseholdMember'), 'addHouseholdMember', {
    i: memberInput(1000 + fresh()),
  });

export const pairDevice = async (world: World): Promise<string> => {
  const data = await call<{ pairGroceryDevice: { device: { id: string } } }>(
    world,
    'reader',
    document('pairGroceryDevice'),
    { label: 'Phone' },
  );

  return data.pairGroceryDevice.device.id;
};

export const queueAndClaim = async (world: World): Promise<string> => {
  await queueJob(world);
  // The browser takes the oldest waiting run, which may be a seeded one: the id it was
  // handed is the one to close.
  return claimJob(world);
};

export const planOf = async (world: World): Promise<string> => {
  const weekOf = weekOfIndex(100 + fresh());
  await call(world, 'reader', document('saveWeekPlan'), {
    i: weekPlanInput(weekOf, ['brownRice']),
  });

  return weekOf;
};

export const endpoint = (): string => `https://push.example.test/${randomUUID()}`;

export const flip = (values: string[]): string => values[fresh() % values.length] ?? 'NEW';
