import { useMealPointer } from '../composables/useMealPointer';
import type { LeftoverAssignment, LeftoverDecision } from '../types/leftover.type';

const { isMealPointer } = useMealPointer();

export const isString = (value: unknown): value is string => typeof value === 'string';

export const isDecision = (value: unknown): value is LeftoverDecision =>
  value === 'used' || value === 'declined';

export const isAssignment = (value: unknown): value is LeftoverAssignment =>
  typeof value === 'object' &&
  value !== null &&
  'origin' in value &&
  isMealPointer(value.origin) &&
  'target' in value &&
  isMealPointer(value.target);
