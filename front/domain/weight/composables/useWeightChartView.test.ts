import { mockNuxtImport } from '@nuxt/test-utils/runtime';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { state } = vi.hoisted(() => ({
  state: { entries: [] as { id: string; date: string; kg: number }[] },
}));

mockNuxtImport('useWeightLog', () => (): object => ({ entries: ref(state.entries) }));

beforeEach(async () => {
  await useNuxtApp().$i18n.setLocale('fr');
  state.entries = [];
});

describe('useWeightChartView', () => {
  it('has no trend with fewer than two weigh-ins', () => {
    state.entries = [{ id: 'a', date: '2026-08-01', kg: 80 }];

    expect(useWeightChartView().hasTrend.value).toBe(false);
  });

  it('draws one raw point per weigh-in, oldest first', () => {
    state.entries = [
      { id: 'b', date: '2026-08-08', kg: 81 },
      { id: 'a', date: '2026-08-01', kg: 80 },
    ];

    const { hasTrend, rawPoints } = useWeightChartView();

    expect(hasTrend.value).toBe(true);
    expect(rawPoints.value).toHaveLength(2);
    expect(rawPoints.value[0]?.x).toBe(0);
  });

  it('labels the chart with the span it covers', () => {
    state.entries = [
      { id: 'a', date: '2026-08-01', kg: 80 },
      { id: 'b', date: '2026-08-08', kg: 81 },
    ];

    expect(useWeightChartView().chartLabel.value).toContain('→');
  });

  it('labels the top, middle and bottom of the weight range', () => {
    state.entries = [
      { id: 'a', date: '2026-08-01', kg: 80 },
      { id: 'b', date: '2026-08-08', kg: 81 },
    ];

    expect(useWeightChartView().yTicks.value).toHaveLength(3);
  });
});
