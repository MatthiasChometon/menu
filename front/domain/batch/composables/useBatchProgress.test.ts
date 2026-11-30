import { mockNuxtImport } from '@nuxt/test-utils/runtime';
import { describe, expect, it, vi } from 'vitest';

const { statuses, setStatus, reset } = vi.hoisted(() => ({
  statuses: {} as Record<string, string>,
  setStatus: vi.fn(),
  reset: vi.fn(),
}));

mockNuxtImport('useCookingLog', () => (): object => ({
  statusOf: (id: string): string => statuses[id] ?? 'todo',
  setStatus,
  progressOf: (): [] => [],
  reset,
}));

describe('useBatchProgress', () => {
  it('has nothing to cook without a plan', () => {
    const { toCook, minutesLeft, hasProgress } = useBatchProgress(
      ref('2026-08-10'),
      computed(() => undefined),
      computed(() => undefined),
    );

    expect(toCook.value).toEqual([]);
    expect(minutesLeft.value).toBe(0);
    expect(hasProgress.value).toBe(false);
  });

  it('hands the writes to the cooking log', () => {
    const api = useBatchProgress(
      ref('2026-08-10'),
      computed(() => undefined),
      computed(() => undefined),
    );

    api.setStatus('r1', 'done');
    api.reset();

    expect(setStatus).toHaveBeenCalledWith('r1', 'done');
    expect(reset).toHaveBeenCalled();
  });
});
