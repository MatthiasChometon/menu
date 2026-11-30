import type { ComputedRef, Ref } from 'vue';
import type { Planner } from '../composables/usePlanner';

/** What the composer page reads off `usePlannerPage`. */
export type PlannerPage = {
  planner: Planner;
  saveAndView: () => Promise<void>;
  justSaved: Ref<boolean>;
  savedLabel: ComputedRef<string>;
  saveState: ComputedRef<SaveState>;
  hasAnyChoice: ComputedRef<boolean>;
  filledDays: ComputedRef<PlannedDay[]>;
  hasWeek: ComputedRef<boolean>;
  canLeaveStep: ComputedRef<boolean>;
  missing: ComputedRef<number>;
  onNext: () => void;
};
