import { JUST_SAVED_MS } from '../constants';
import { missingPicks } from '../rules/missing-picks';

// What the composer page does besides drawing: leave a step, enter the week,
// save and go to it, say when it was saved. The page and its pieces only draw.
export const usePlannerPage = (): PlannerPage => {
  const planner = usePlanner();
  const { days, step, steps, currentGroups, isStepComplete, limitsOf, chosenDishes } = planner;
  const { needsSpread, spread, goNext, save, saveFailed, savedAt, isDirty } = planner;
  const { week: plannerWeek } = usePlannerWeek();
  // The week the rest of the app shows is its own state; on a successful save we
  // point it at the week just composed and go there, so the reader sees their
  // menu instead of landing on whatever week the home would have opened on.
  const { selectedWeek } = useSelectedWeek();
  const { user } = useAuth();
  const { locale } = useNuxtApp().$i18n;
  const localePath = useLocalePath();

  const saveAndView = async (): Promise<void> => {
    await save();
    if (saveFailed.value) return;

    selectedWeek.value = plannerWeek.value;
    await navigateTo(localePath('/'));
  };

  const justSaved = ref(false);
  const savedLabel = computed((): string =>
    savedAt.value === undefined
      ? ''
      : new Intl.DateTimeFormat(locale.value, {
          timeZone: 'Europe/Paris',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date(savedAt.value)),
  );

  watch(savedAt, (at): void => {
    if (at === undefined) return;

    justSaved.value = true;
    const timer = setTimeout((): void => {
      justSaved.value = false;
    }, JUST_SAVED_MS);
    onScopeDispose((): void => clearTimeout(timer));
  });

  const saveState = computed((): SaveState =>
    saveStateOf({
      isSignedIn: user.value !== undefined,
      failed: saveFailed.value,
      isDirty: isDirty.value,
      savedAt: savedAt.value,
    }),
  );

  const hasAnyChoice = computed((): boolean =>
    Object.values(chosenDishes.value).some((picked): boolean => picked.length > 0),
  );

  const filledDays = computed((): PlannedDay[] =>
    days.value.filter((day): boolean => day.meals.length > 0),
  );

  const hasWeek = computed((): boolean => filledDays.value.length > 0);

  // Only the savoury dishes are required: a week with no lunch cannot be spread.
  // The other steps may be skipped, so the button says so rather than blocking.
  // Every step has a floor now: a week missing a meal is one the solver has to
  // stretch past what anyone eats, and it falls off target.
  const canLeaveStep = computed(
    (): boolean => currentGroups.value === undefined || isStepComplete(step.value),
  );

  const missing = computed((): number =>
    missingPicks(currentGroups.value ?? [], chosenDishes.value, limitsOf),
  );

  // Spreading is what turns four lists into a week, and it has to happen however
  // the week is reached: the steps are clickable, and arriving through the bar
  // used to land on an empty week with nothing to save.
  const enterWeek = (): void => {
    // Also when the selection moved since the last spread: otherwise the week
    // still shows the dishes chosen before, and the new one never reaches it.
    if (needsSpread.value) spread();
  };

  const onNext = (): void => {
    if (step.value === steps.length - 1) enterWeek();
    goNext();
  };

  onMounted(async (): Promise<void> => {
    await planner.loadFromAccount();
  });

  watch(user, async (): Promise<void> => {
    await planner.loadFromAccount();
  });

  // Watched from the page rather than from the planner: every picker calls
  // usePlanner too, and a watcher declared there would fire once per component,
  // each one parking the week over the last one's work.
  watch(plannerWeek, (week, previous): void => {
    planner.switchWeek(week, previous);
  });

  return {
    planner,
    saveAndView,
    justSaved,
    savedLabel,
    saveState,
    hasAnyChoice,
    filledDays,
    hasWeek,
    canLeaveStep,
    missing,
    onNext,
  };
};
