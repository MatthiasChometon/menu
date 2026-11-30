import type { WeightDraft, WeightEntry } from '../types/weight.type';
import { weightDeltaOf } from '../rules/weight-delta';

export type WeightRowView = {
  entry: WeightEntry;
  dateLabel: string;
  editLabel: string;
  deleteLabel: string;
  /** Against the weigh-in right before it — the previous row down the list,
   *  since the newest comes first — so a glance down the diary shows the same
   *  small steps the chart draws as a line. Undefined for the oldest entry. */
  deltaLabel: string | undefined;
  isGain: boolean;
};

// Inline editing and inline removal, the same shape as the household list:
// the row being changed carries its own small form, and removal is asked for
// in place rather than behind a dialog.
export const useWeightList = (): {
  rows: ComputedRef<WeightRowView[]>;
  editingId: Ref<string | undefined>;
  draft: Ref<WeightDraft | undefined>;
  editError: Ref<string | undefined>;
  isSavingEdit: Ref<boolean>;
  removingId: Ref<string | undefined>;
  isRemoving: Ref<boolean>;
  hasRemovalFailed: Ref<boolean>;
  startEdit: (entry: WeightEntry) => void;
  cancelEdit: () => void;
  saveEdit: () => Promise<void>;
  confirmRemoval: (id: string) => Promise<void>;
} => {
  const { entries, update, remove, errorOf } = useWeightLog();
  const { t, locale } = useNuxtApp().$i18n;
  const { dayLabelOf } = useWeightDates();
  const { hasFailed: hasRemovalFailed, run: runRemoval } = useAttempt();

  const editingId = ref<string>();
  const draft = ref<WeightDraft>();
  const editError = ref<string>();
  const isSavingEdit = ref(false);
  const removingId = ref<string>();
  const isRemoving = ref(false);

  const startEdit = (entry: WeightEntry): void => {
    editingId.value = entry.id;
    draft.value = { date: entry.date, kg: entry.kg };
    editError.value = undefined;
  };

  const cancelEdit = (): void => {
    editingId.value = undefined;
    draft.value = undefined;
    editError.value = undefined;
  };

  const saveEdit = async (): Promise<void> => {
    if (editingId.value === undefined || draft.value === undefined) return;

    const validation = errorOf(draft.value);
    editError.value = validation;
    if (validation !== undefined) return;

    isSavingEdit.value = true;
    try {
      await update(editingId.value, draft.value);
    } catch {
      editError.value = t('weight.log.saveFailed');
      return;
    } finally {
      isSavingEdit.value = false;
    }

    cancelEdit();
  };

  const confirmRemoval = async (id: string): Promise<void> => {
    removingId.value = undefined;
    isRemoving.value = true;
    try {
      await runRemoval(() => remove(id));
    } finally {
      isRemoving.value = false;
    }
  };

  const dateLabelOf = (entry: WeightEntry): string =>
    dayLabelOf(entry.date, locale.value, { day: 'numeric', month: 'long', year: 'numeric' });

  const rows = computed((): WeightRowView[] =>
    entries.value.map((entry, index): WeightRowView => {
      const dateLabel = dateLabelOf(entry);
      const delta = weightDeltaOf(entry.kg, entries.value[index + 1]?.kg);

      return {
        entry,
        dateLabel,
        editLabel: `${t('weight.log.edit')} ${dateLabel}`,
        deleteLabel: `${t('weight.log.delete')} ${dateLabel}`,
        deltaLabel: delta?.label,
        isGain: delta?.isGain ?? true,
      };
    }),
  );

  return {
    rows,
    editingId,
    draft,
    editError,
    isSavingEdit,
    removingId,
    isRemoving,
    hasRemovalFailed,
    startEdit,
    cancelEdit,
    saveEdit,
    confirmRemoval,
  };
};
