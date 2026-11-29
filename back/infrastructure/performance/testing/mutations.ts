import { randomUUID } from 'node:crypto';
import { graphqlDocument as document } from '../../testing/graphql-documents';
import { queueJob } from './actions';
import { call } from './call';
import { CONTEXT, MEASUREMENTS } from './constants';
import { fresh } from './counter';
import { graphql } from './graphqlOperation';
import {
  dayOfIndex,
  foodInput,
  memberInput,
  needs,
  outcome,
  recipeInput,
  weekOfIndex,
  weekPlanInput,
} from './inputs';
import type { Operation } from './operation.type';
import {
  addMember,
  addWeight,
  createFood,
  createRecipe,
  endpoint,
  flip,
  foodsOfReader,
  pairDevice,
  planOf,
  queueAndClaim,
} from './preparers';

let subscribed = '';

// The household is capped, so the member this adds is taken back before the next call.
let lastMember = '';
const addHouseholdMemberOperation: Operation = {
  name: 'addHouseholdMember',
  budget: 'mutation',
  prepare: async (world): Promise<string> => {
    if (lastMember !== '') {
      await call(world, 'reader', document('removeHouseholdMember'), {
        id: lastMember,
      });
    }
    lastMember = '';

    return '';
  },
  run: async (world): Promise<void> => {
    lastMember = await addMember(world);
  },
};

// Every GraphQL mutation of the schema.
export const MUTATIONS: Operation[] = [
  addHouseholdMemberOperation,
  graphql('addWeightEntry', 'reader', document('addWeightEntry'), (): object => ({
    i: { date: dayOfIndex(2000 + fresh()), kg: 79.5 },
  })),
  graphql('adjustNutritionTargets', 'reader', document('adjustNutritionTargets'), (): object => ({
    deltaKcal: fresh() % 2 === 0 ? 50 : -50,
  })),
  graphql('blockAccount', 'admin', document('blockAccount'), (world): object => ({
    i: { reportId: world.ids.bugReport, blocked: false },
  })),
  graphql('claimGroceryJob', 'device', document('claimGroceryJob'), undefined, async (world) => {
    await queueJob(world);

    return '';
  }),
  graphql('createCustomFood', 'reader', document('createCustomFood'), (): object => ({
    i: foodInput(3000 + fresh()),
  })),
  graphql('createCustomRecipe', 'reader', document('createCustomRecipe'), (): object => ({
    i: recipeInput(3000 + fresh(), foodsOfReader),
  })),
  graphql('createGroceryJob', 'reader', document('createGroceryJob'), (): object => ({
    i: { weekOf: weekOfIndex(1), needs: needs() },
  })),
  graphql(
    'deleteCustomFood',
    'reader',
    document('deleteCustomFood'),
    (_world, id): object => ({ id }),
    createFood,
  ),
  graphql(
    'deleteCustomRecipe',
    'reader',
    document('deleteCustomRecipe'),
    (_world, id): object => ({ id }),
    createRecipe,
  ),
  graphql(
    'deleteWeekPlan',
    'reader',
    document('deleteWeekPlan'),
    (_world, weekOf): object => ({ weekOf }),
    planOf,
  ),
  graphql(
    'deleteWeightEntry',
    'reader',
    document('deleteWeightEntry'),
    (_world, id): object => ({ id }),
    addWeight,
  ),
  graphql(
    'finishGroceryJob',
    'device',
    document('finishGroceryJob'),
    (_world, jobId): object => ({ jobId, i: outcome() }),
    queueAndClaim,
  ),
  graphql('pairGroceryDevice', 'reader', document('pairGroceryDevice'), (): object => ({
    label: 'Tablet',
  })),
  graphql(
    'removeHouseholdMember',
    'reader',
    document('removeHouseholdMember'),
    (_world, id): object => ({ id }),
    addMember,
  ),
  graphql('reportBug', 'reader', document('reportBug'), (): object => ({
    i: { severity: 'COSMETIC', message: `The button ${fresh()} is misaligned`, context: CONTEXT },
  })),
  graphql('reportCarrefourSession', 'device', document('reportCarrefourSession'), (): object => ({
    signedIn: fresh() % 2 === 0,
  })),
  graphql(
    'reportGroceryJobEvent',
    'device',
    document('reportGroceryJobEvent'),
    (world): object => ({
      jobId: world.ids.runningJob,
      i: { eventId: randomUUID(), kind: 'LINE_ADDED', foodId: 'brownRice', label: 'Brown rice' },
    }),
  ),
  graphql('requestImprovement', 'reader', document('requestImprovement'), (): object => ({
    i: {
      importance: 'NICE_TO_HAVE',
      message: `Idea ${fresh()} for the week page`,
      context: CONTEXT,
    },
  })),
  graphql('saveGroceryPreference', 'reader', document('saveGroceryPreference'), (): object => ({
    i: { alertThresholdCents: 10_000 + fresh() },
  })),
  graphql('saveGrocerySlotWindows', 'reader', document('saveGrocerySlotWindows'), (): object => ({
    i: { windows: [{ weekday: 1 + (fresh() % 7), startMinute: 1080, endMinute: 1260 }] },
  })),
  graphql('saveProfile', 'reader', document('saveProfile'), (): object => ({
    i: { ...MEASUREMENTS, age: 25 + (fresh() % 10) },
  })),
  graphql('saveWeekPlan', 'reader', document('saveWeekPlan'), (world): object => ({
    i: weekPlanInput(world.weekOf, ['brownRice', 'oats']),
  })),
  graphql('setBugStatus', 'admin', document('setBugStatus'), (world): object => ({
    i: { id: world.ids.bugReport, status: flip(['FIXED', 'NEW', 'DISMISSED']) },
  })),
  graphql('setImprovementStatus', 'admin', document('setImprovementStatus'), (world): object => ({
    i: { id: world.ids.improvement, status: flip(['PLANNED', 'NEW', 'DONE']) },
  })),
  graphql('subscribeToGroceryPush', 'reader', document('subscribeToGroceryPush'), (): object => {
    subscribed = endpoint();

    return { i: { endpoint: subscribed, p256dh: 'p256dh-key', auth: 'auth-key' } };
  }),
  graphql(
    'unpairGroceryDevice',
    'reader',
    document('unpairGroceryDevice'),
    (_world, deviceId): object => ({ deviceId }),
    pairDevice,
  ),
  graphql(
    'unsubscribeFromGroceryPush',
    'reader',
    document('unsubscribeFromGroceryPush'),
    (): object => ({ endpoint: subscribed }),
    async (world): Promise<string> => {
      subscribed = endpoint();
      await call(world, 'reader', document('subscribeToGroceryPush'), {
        i: { endpoint: subscribed, p256dh: 'p256dh-key', auth: 'auth-key' },
      });

      return subscribed;
    },
  ),
  graphql('updateCustomFood', 'reader', document('updateCustomFood'), (world): object => ({
    i: { id: world.ids.food, ...foodInput(fresh()) },
  })),
  graphql('updateCustomRecipe', 'reader', document('updateCustomRecipe'), (world): object => ({
    i: { id: world.ids.recipe, ...recipeInput(fresh(), foodsOfReader) },
  })),
  graphql(
    'updateHouseholdMember',
    'reader',
    document('updateHouseholdMember'),
    (world): object => ({ i: { id: world.ids.member, ...memberInput(fresh()) } }),
  ),
  graphql('updateWeightEntry', 'reader', document('updateWeightEntry'), (world): object => ({
    i: { id: world.ids.weight, date: dayOfIndex(119), kg: 70 + (fresh() % 5) },
  })),
];
