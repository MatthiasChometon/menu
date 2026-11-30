import { mockNuxtImport } from '@nuxt/test-utils/runtime';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { state, update, remove, errorOf } = vi.hoisted(() => ({
  state: { entries: [] as { id: string; date: string; kg: number }[] },
  update: vi.fn(),
  remove: vi.fn(),
  errorOf: vi.fn(),
}));

mockNuxtImport('useWeightLog', () => (): object => ({
  entries: ref(state.entries),
  update,
  remove,
  errorOf,
}));

beforeEach(async () => {
  await useNuxtApp().$i18n.setLocale('fr');
  state.entries = [
    { id: 'b', date: '2026-08-08', kg: 80.5 },
    { id: 'a', date: '2026-08-01', kg: 80 },
  ];
  update.mockReset();
  remove.mockReset();
  errorOf.mockReturnValue(undefined);
});

describe('useWeightList', () => {
  it('compares each row with the one right below it', () => {
    const { rows } = useWeightList();

    expect(rows.value.map((row) => row.deltaLabel)).toEqual(['+0.5', undefined]);
  });

  it('opens a draft on the row being edited', () => {
    const { startEdit, editingId, draft } = useWeightList();

    startEdit({ id: 'a', date: '2026-08-01', kg: 80 });

    expect(editingId.value).toBe('a');
    expect(draft.value).toEqual({ date: '2026-08-01', kg: 80 });
  });

  it('keeps the row open and says why when the draft is refused', async () => {
    errorOf.mockReturnValue('too heavy');
    const { startEdit, saveEdit, editError, editingId } = useWeightList();
    startEdit({ id: 'a', date: '2026-08-01', kg: 80 });

    await saveEdit();

    expect(editError.value).toBe('too heavy');
    expect(editingId.value).toBe('a');
    expect(update).not.toHaveBeenCalled();
  });

  it('closes the row once the edit is saved', async () => {
    const { startEdit, saveEdit, editingId } = useWeightList();
    startEdit({ id: 'a', date: '2026-08-01', kg: 80 });

    await saveEdit();

    expect(update).toHaveBeenCalledWith('a', { date: '2026-08-01', kg: 80 });
    expect(editingId.value).toBeUndefined();
  });

  it('removes an entry and clears the removal prompt', async () => {
    const { removingId, confirmRemoval } = useWeightList();
    removingId.value = 'a';

    await confirmRemoval('a');

    expect(remove).toHaveBeenCalledWith('a');
    expect(removingId.value).toBeUndefined();
  });
});
