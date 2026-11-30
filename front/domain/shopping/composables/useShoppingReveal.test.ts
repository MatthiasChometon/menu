import { mockNuxtImport } from '@nuxt/test-utils/runtime';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { useShoppingReveal } from './useShoppingReveal';

const staged = vi.hoisted((): { tasks: Array<() => void> } => ({ tasks: [] }));

mockNuxtImport('useStagedReveal', () => (): { stage: (render: () => void) => void } => ({
  stage: (render): void => {
    staged.tasks.push(render);
  },
}));

beforeEach((): void => {
  staged.tasks = [];
});

const flush = (): void => {
  for (const task of staged.tasks.splice(0)) task();
};

describe('the staged reveal of the shopping list', () => {
  it('stages nothing while the household is not known', async () => {
    const isMounted = ref(true);
    const isLoadingEaters = ref(true);
    const { isListReady, isListShown } = useShoppingReveal(isMounted, isLoadingEaters, () => 3);
    await nextTick();

    expect(isListReady.value).toBe(false);
    expect(staged.tasks).toHaveLength(0);
    expect(isListShown.value).toBe(false);
  });

  it('stages one task per aisle plus the seasonings and the pantry', async () => {
    const isMounted = ref(false);
    const isLoadingEaters = ref(false);
    useShoppingReveal(isMounted, isLoadingEaters, () => 3);

    isMounted.value = true;
    await nextTick();

    expect(staged.tasks).toHaveLength(5);
  });

  it('shows each section in turn and the whole list after the last', async () => {
    const isMounted = ref(true);
    const isLoadingEaters = ref(false);
    const { isListShown, isSectionShown } = useShoppingReveal(isMounted, isLoadingEaters, () => 1);

    const [first, second, third] = staged.tasks;
    first?.();
    expect(isSectionShown(0)).toBe(true);
    expect(isSectionShown(1)).toBe(false);
    expect(isListShown.value).toBe(false);

    second?.();
    third?.();
    expect(isListShown.value).toBe(true);
    expect(isSectionShown(2)).toBe(true);
    flush();
  });
});
