import { graphqlDocument as document } from '../../testing/graphql-documents';
import { graphql, query } from './graphqlOperation';
import { MEASUREMENTS } from './constants';
import type { Operation } from './operation.type';

// Every GraphQL query of the schema.
export const QUERIES: Operation[] = [
  query('amIAdmin', 'admin'),
  query('bugReports', 'admin'),
  query('googleEnabled', 'anonymous'),
  graphql('groceryJob', 'reader', document('groceryJob'), (world): object => ({
    id: world.ids.runningJob,
  })),
  query('groceryPushKey', 'anonymous'),
  query('householdMembers', 'reader'),
  query('improvementRequests', 'admin'),
  query('me', 'reader'),
  query('myCustomFoods', 'reader'),
  query('myCustomRecipes', 'reader'),
  query('myGroceryDevices', 'reader'),
  query('myGroceryJobs', 'reader'),
  query('myGroceryPreference', 'reader'),
  query('myGrocerySlotWindows', 'reader'),
  query('myProfile', 'reader'),
  graphql('myWeekPlan', 'reader', document('myWeekPlan'), (world): object => ({
    weekOf: world.weekOf,
  })),
  query('myWeekPlans', 'reader'),
  query('myWeightEntries', 'reader'),
  graphql('nutritionTargets', 'anonymous', document('nutritionTargets'), (): object => ({
    i: MEASUREMENTS,
  })),
];
