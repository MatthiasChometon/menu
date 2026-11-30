import { describe, expect, it, vi } from 'vitest';
import type { MeasurementsInput } from '#gql';

const actions = (): {
  add: ReturnType<typeof vi.fn>;
  update: ReturnType<typeof vi.fn>;
  remove: ReturnType<typeof vi.fn>;
} => ({
  add: vi.fn().mockResolvedValue(undefined),
  update: vi.fn().mockResolvedValue(undefined),
  remove: vi.fn().mockResolvedValue(undefined),
});

const answers = { age: 30 } as MeasurementsInput;

describe('useHouseholdEditor', () => {
  it('opens an empty draft to add somebody', () => {
    const { draft, startAdding } = useHouseholdEditor(actions());

    startAdding();

    expect(draft.value).toEqual({ name: '' });
  });

  it('adds the member when the draft has no id, then closes', async () => {
    const api = actions();
    const { draft, startAdding, saveAnswers } = useHouseholdEditor(api);
    startAdding();
    draft.value = { name: 'Lea' };

    await saveAnswers(answers);

    expect(api.add).toHaveBeenCalledWith('Lea', answers);
    expect(api.update).not.toHaveBeenCalled();
    expect(draft.value).toBeUndefined();
  });

  it('updates the member when the draft carries an id', async () => {
    const api = actions();
    const { draft, saveAnswers } = useHouseholdEditor(api);
    draft.value = { id: 'm1', name: 'Lea' };

    await saveAnswers(answers);

    expect(api.update).toHaveBeenCalledWith('m1', 'Lea', answers);
    expect(api.add).not.toHaveBeenCalled();
  });

  it('does nothing when there is no draft to save', async () => {
    const api = actions();
    const { saveAnswers } = useHouseholdEditor(api);

    await saveAnswers(answers);

    expect(api.add).not.toHaveBeenCalled();
    expect(api.update).not.toHaveBeenCalled();
  });

  it('clears the removal prompt and removes the member', async () => {
    const api = actions();
    const { removing, confirmRemoval } = useHouseholdEditor(api);
    removing.value = 'm1';

    await confirmRemoval('m1');

    expect(api.remove).toHaveBeenCalledWith('m1');
    expect(removing.value).toBeUndefined();
  });

  it('reports a removal that failed', async () => {
    const api = actions();
    api.remove.mockRejectedValue(new Error('down'));
    const { hasFailed, confirmRemoval } = useHouseholdEditor(api);

    await confirmRemoval('m1');

    expect(hasFailed.value).toBe(true);
  });
});
