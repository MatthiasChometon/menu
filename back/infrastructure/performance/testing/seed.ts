import { graphqlDocument as document } from '../../testing/graphql-documents';
import { MEASUREMENTS, SEED } from './constants';
import { call } from './call';
import {
  dayOfIndex,
  foodInput,
  memberInput,
  recipeInput,
  weekOfIndex,
  weekPlanInput,
} from './inputs';
import { repeat } from './repeat';
import type { Caller, Created, Sizes } from './world.type';

/** Fills the reader's account with months of data, through the same API the app uses. */
export const seedReader = async (
  world: Caller,
  size: Sizes = SEED,
): Promise<{ foodIds: string[]; recipeIds: string[]; weightId: string; memberId: string }> => {
  await call(world, 'reader', document('saveProfile'), {
    i: MEASUREMENTS,
  });

  const foodIds: string[] = [];
  await repeat(size.foods, async (index): Promise<void> => {
    const { createCustomFood } = await call<{ createCustomFood: Created }>(
      world,
      'reader',
      document('createCustomFood'),
      { i: foodInput(index) },
    );
    foodIds.push(createCustomFood.id);
  });

  const recipeIds: string[] = [];
  await repeat(size.recipes, async (index): Promise<void> => {
    const { createCustomRecipe } = await call<{ createCustomRecipe: Created }>(
      world,
      'reader',
      document('createCustomRecipe'),
      { i: recipeInput(index, foodIds.slice(index % 100)) },
    );
    recipeIds.push(createCustomRecipe.id);
  });

  let weightId = '';
  await repeat(size.weights, async (index): Promise<void> => {
    const { addWeightEntry } = await call<{ addWeightEntry: Created }>(
      world,
      'reader',
      document('addWeightEntry'),
      { i: { date: dayOfIndex(index), kg: 80 - index / 20 } },
    );
    weightId = addWeightEntry.id;
  });

  await repeat(size.weekPlans, async (index): Promise<void> => {
    await call(world, 'reader', document('saveWeekPlan'), {
      i: weekPlanInput(weekOfIndex(index), recipeIds),
    });
  });

  let memberId = '';
  await repeat(size.members, async (index): Promise<void> => {
    const { addHouseholdMember } = await call<{ addHouseholdMember: Created }>(
      world,
      'reader',
      document('addHouseholdMember'),
      { i: memberInput(index) },
    );
    memberId = addHouseholdMember.id;
  });

  return { foodIds, recipeIds, weightId, memberId };
};
