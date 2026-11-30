import { mountSuspended } from '@nuxt/test-utils/runtime';
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, nextTick, ref } from 'vue';

describe('useCardRedraw', () => {
  it('draws once mounted, then again when a named source changes', async () => {
    const redraw = vi.fn(() => Promise.resolve());
    const week = ref('2026-11-23');
    await mountSuspended(
      defineComponent({
        setup: (): (() => null) => {
          useCardRedraw(redraw, [week]);
          return (): null => null;
        },
      }),
    );
    expect(redraw).toHaveBeenCalledTimes(1);

    week.value = '2026-11-30';
    await nextTick();

    expect(redraw).toHaveBeenCalledTimes(2);
  });
});
