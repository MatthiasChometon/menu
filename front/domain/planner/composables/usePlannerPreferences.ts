import { DEFAULT_PREFERENCES } from '../constants';
import { isPreferences } from '../guards/preferences.guards';
import { withExclusionToggled } from '../rules/preferences';

// One instance for the whole app, not one per caller. usePlanner() is invoked
// from several components at once (the composer, every picker, the day
// cards), and a fresh useLocalStorage() per call would only pick up another
// instance's write on the next storage event — which browsers never fire
// back into the tab that made the change. Sharing the ref is what keeps a
// preference set in one place visible everywhere else in the same tick.
let sharedPreferences: Ref<PlannerPreferences> | undefined;

const { storedValue } = useStoredValue();

const preferencesRef = (): Ref<PlannerPreferences> => {
  sharedPreferences ??= storedValue<PlannerPreferences>(
    'planner:preferences',
    DEFAULT_PREFERENCES,
    isPreferences,
  );
  return sharedPreferences;
};

export const usePlannerPreferences = (): {
  preferences: Ref<PlannerPreferences>;
  toggleExcluded: (kind: DishKind) => void;
  setMaxPrepMinutes: (minutes: number | undefined) => void;
  setMaxRepeatsPerWeek: (repeats: number | undefined) => void;
  setWeeklyBudget: (euros: number | undefined) => void;
} => {
  const preferences = preferencesRef();

  return {
    preferences,
    toggleExcluded: (kind: DishKind): void => {
      preferences.value = {
        ...preferences.value,
        excludedKinds: withExclusionToggled(preferences.value.excludedKinds, kind),
      };
    },
    setMaxPrepMinutes: (minutes: number | undefined): void => {
      preferences.value = { ...preferences.value, maxPrepMinutes: minutes };
    },
    setMaxRepeatsPerWeek: (repeats: number | undefined): void => {
      preferences.value = { ...preferences.value, maxRepeatsPerWeek: repeats };
    },
    setWeeklyBudget: (euros: number | undefined): void => {
      preferences.value = {
        ...preferences.value,
        weeklyBudget: euros === undefined || euros <= 0 ? undefined : euros,
      };
    },
  };
};
