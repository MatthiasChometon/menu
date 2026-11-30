import { daysFrom } from '../rules/window';

export type PlannerDayState = {
  plan: Ref<PlannedWeek>;
  /** Which slots are pinned, day by day. Kept apart from the plan itself so a
   *  spread can tell "keep this" from "this is what was there before". */
  locked: Ref<LockedSlots>;
  isDirty: Ref<boolean>;
  /** Marks the week as changed since it was last saved. */
  touch: () => void;
  /** The days this window covers, in order from the day it starts. */
  windowDays: ComputedRef<readonly DayKey[]>;
};

export const usePlannerDayState = (): PlannerDayState => {
  const { dayOrder } = useMenu();
  const { week: plannerWeek, length } = usePlannerWeek();

  // The days this window covers, in order from the day it starts — the axis the
  // dishes are spread over and the week is measured on. All windows start on the
  // same weekday, so this is stable as the reader moves between them; it falls
  // back to the plain week only before the browser date is known.
  const windowDays = computed((): readonly DayKey[] =>
    plannerWeek.value === '' ? dayOrder : daysFrom(plannerWeek.value, length.value),
  );

  // Shared, so leaving the page and coming back does not lose an afternoon of
  // choices. Persisting it properly is the account job, not this composable.
  const plan = useState<PlannedWeek>('planner:plan', (): PlannedWeek => ({
    weekOf: plannerWeek.value,
    days: {},
  }));
  const locked = useState<LockedSlots>('planner:locked', (): LockedSlots => ({}));
  const isDirty = useState<boolean>('planner:dirty', (): boolean => false);

  const touch = (): void => {
    isDirty.value = true;
  };

  return { plan, locked, isDirty, touch, windowDays };
};
