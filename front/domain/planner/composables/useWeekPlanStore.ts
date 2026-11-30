import type { WeekPlanInput } from '#gql';
import { fromApi, toInput } from '../mapper';

export const useWeekPlanStore = (): {
  toInput: (plan: PlannedWeek) => WeekPlanInput;
  fromApi: (weekOf: string, days: ApiPlannedDay[]) => PlannedWeek;
  load: (weekOf: string) => Promise<PlannedWeek | undefined>;
  save: (plan: PlannedWeek) => Promise<string | undefined>;
} => {
  return {
    toInput,
    fromApi,
    // Undefined means nothing is stored for this week. A failed read throws:
    // "the API did not answer" is not "there is nothing", and callers need to
    // tell the two apart to offer a retry instead of a blank week.
    load: async (weekOf: string): Promise<PlannedWeek | undefined> => {
      const result = await GqlMyWeekPlan({ weekOf });
      const plan = result.myWeekPlan;

      return plan === undefined || plan === null ? undefined : fromApi(plan.weekOf, plan.days);
    },
    save: async (plan: PlannedWeek): Promise<string | undefined> => {
      const result = await GqlSaveWeekPlan({ input: toInput(plan) });

      // The week the whole app shows (Semaine, Courses, Cuisine) is cached under
      // this key by menu/useSelectedWeek. It is keyed by nothing that changes on
      // a save, so without clearing it the reader lands back on the empty week
      // they saw before composing — the menu looks unsaved when it is not.
      // Cleared, the next page that reads it refetches and the week appears.
      clearNuxtData('menu:shown');

      return result.saveWeekPlan.updatedAt;
    },
  };
};
