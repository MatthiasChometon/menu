import { DEFAULT_HISTORY_SETTINGS, DEFAULT_VARIETY_WINDOW_WEEKS } from '../constants';
import { isEntry, isHistorySettings } from '../guards/history.guards';
import { byMostRecent, withEntryUpserted } from '../rules/history-entries';
import { repeatPenaltyOf } from '../rules/repeat-penalty';

// One instance for the whole app: usePlanner() is called from several
// components at once, and a spread recorded from one instance's fresh
// useLocalStorage() would not be visible from another's until a storage
// event — which never fires back into the tab that made the write. Sharing
// the ref is what lets a spread on the composer page show up immediately in
// the same request for past weeks.
let sharedEntries: Ref<ComposedWeekEntry[]> | undefined;

const { storedValue, isArrayOf } = useStoredValue();

const entriesRef = (): Ref<ComposedWeekEntry[]> => {
  sharedEntries ??= storedValue<ComposedWeekEntry[]>('planner:history', [], isArrayOf(isEntry));
  return sharedEntries;
};

let sharedSettings: Ref<HistorySettings> | undefined;

const settingsRef = (): Ref<HistorySettings> => {
  sharedSettings ??= storedValue<HistorySettings>(
    'planner:historySettings',
    DEFAULT_HISTORY_SETTINGS,
    isHistorySettings,
  );
  return sharedSettings;
};

// A week counts as composed once it has actually been spread onto its days —
// picking dishes that are never placed is not a week worth remembering.
export const usePlannerHistory = (): {
  entries: Ref<ComposedWeekEntry[]>;
  /** Remembers this week's selection as the one it was last spread with. */
  record: (weekOf: string, chosen: Partial<Record<RecipeSlot, string[]>>) => void;
  /** The window the penalty currently looks back over — the reader's own
   *  setting, or the default when they never set one. */
  varietyWindowWeeks: ComputedRef<number>;
  /** The reader's raw choice, undefined meaning "the default" — what the
   *  preferences panel needs to show the right option selected. */
  varietyWindowWeeksSetting: ComputedRef<number | undefined>;
  setVarietyWindowWeeks: (weeks: number | undefined) => void;
  /** How much this dish should lose against the others, for having shown up
   *  in one of the recent weeks. Zero for a dish that has not. */
  repeatPenalty: (excludingWeek: string, recipeId: string) => number;
  /** Past weeks, most recent first, to offer as a base for a new one. */
  entriesExcept: (weekOf: string) => ComposedWeekEntry[];
} => {
  const entries = entriesRef();
  const settings = settingsRef();

  const varietyWindowWeeks = computed(
    (): number => settings.value.varietyWindowWeeks ?? DEFAULT_VARIETY_WINDOW_WEEKS,
  );

  return {
    entries,
    record: (weekOf: string, chosen: Partial<Record<RecipeSlot, string[]>>): void => {
      entries.value = withEntryUpserted(entries.value, {
        weekOf,
        chosen,
        composedAt: new Date().toISOString(),
      });
    },
    varietyWindowWeeks,
    varietyWindowWeeksSetting: computed(
      (): number | undefined => settings.value.varietyWindowWeeks,
    ),
    setVarietyWindowWeeks: (weeks: number | undefined): void => {
      settings.value = { ...settings.value, varietyWindowWeeks: weeks };
    },
    repeatPenalty: (excludingWeek: string, recipeId: string): number =>
      repeatPenaltyOf(entries.value, excludingWeek, recipeId, varietyWindowWeeks.value),
    entriesExcept: (weekOf: string): ComposedWeekEntry[] =>
      entries.value.filter((entry): boolean => entry.weekOf !== weekOf).sort(byMostRecent),
  };
};
