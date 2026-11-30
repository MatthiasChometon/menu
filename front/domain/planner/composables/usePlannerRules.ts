import { PLANNER_RULES } from '../constants';

// What the composer is built on: which dishes fill which meals, how many of each
// a week needs, and the screens it walks through. Constants, kept apart from the
// state that moves.
export const usePlannerRules = (): PlannerRules => PLANNER_RULES;
