import type { Ref } from 'vue';
import { useStoredValue } from '../composables/useStoredValue';
import { isAssignment, isDecision, isString } from '../guards/leftovers.guards';
import type { LeftoverAssignment, LeftoverDecision } from '../types/leftover.type';

const { storedValue, isRecordOf, isArrayOf } = useStoredValue();

// Three stores per week. The origin (where the leftovers came from), the
// decision about the next day's version of the same slot (use them there, or
// stick to the plan), and the explicit assignments (this exact slot, chosen on
// purpose, however far out) are kept apart: declaring a leftover does not
// itself decide what happens with it, and picking a slot on purpose is a
// different act from nudging the very next day.
const originStores = new Map<string, Ref<string[]>>();
const decisionStores = new Map<string, Ref<Record<string, LeftoverDecision>>>();
const assignmentStores = new Map<string, Ref<LeftoverAssignment[]>>();

export const originsFor = (weekOf: string): Ref<string[]> => {
  const existing = originStores.get(weekOf);
  if (existing !== undefined) return existing;

  const created = storedValue<string[]>(`leftoverOrigins:${weekOf}`, [], isArrayOf(isString));
  originStores.set(weekOf, created);
  return created;
};

export const decisionsFor = (weekOf: string): Ref<Record<string, LeftoverDecision>> => {
  const existing = decisionStores.get(weekOf);
  if (existing !== undefined) return existing;

  const created = storedValue<Record<string, LeftoverDecision>>(
    `leftoverDecisions:${weekOf}`,
    {},
    isRecordOf(isDecision),
  );
  decisionStores.set(weekOf, created);
  return created;
};

export const assignmentsFor = (weekOf: string): Ref<LeftoverAssignment[]> => {
  const existing = assignmentStores.get(weekOf);
  if (existing !== undefined) return existing;

  const created = storedValue<LeftoverAssignment[]>(
    `leftoverAssignments:${weekOf}`,
    [],
    isArrayOf(isAssignment),
  );
  assignmentStores.set(weekOf, created);
  return created;
};
