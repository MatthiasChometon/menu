import type { WeightEntry } from '../types/weight.type';
import { chronological } from '../rules/chronological';
import type { ChartPoint, XTick, YTick } from './useWeightChart';

// Three layers, weakest signal first: the raw weigh-ins (noisy, day to day),
// the moving average on top of them (what the diary is actually trending
// towards), and the target corridor behind both (what "on pace" would have
// looked like from the very first weigh-in). This turns the diary into what the
// chart draws: points, paths, ticks and its spoken label.
export const useWeightChartView = (): {
  viewBox: { width: number; height: number };
  hasTrend: ComputedRef<boolean>;
  rawPoints: ComputedRef<ChartPoint[]>;
  trendPath: ComputedRef<string>;
  trendLength: ComputedRef<number>;
  bandPolygon: ComputedRef<string>;
  yTicks: ComputedRef<YTick[]>;
  xTicks: ComputedRef<XTick[]>;
  chartLabel: ComputedRef<string>;
} => {
  const { entries } = useWeightLog();
  const { movingAverageOf, targetBandOf } = useWeightTrend();
  const {
    viewBox,
    rangeOf,
    pathOf,
    lengthOf,
    bandPolygonOf,
    domainOf,
    pointOf,
    yTicksOf,
    xTicksOf,
  } = useWeightChart();
  const { t, locale } = useNuxtApp().$i18n;
  const { dayLabelOf } = useWeightDates();

  const ordered = computed((): WeightEntry[] => chronological(entries.value));
  const hasTrend = computed((): boolean => ordered.value.length >= 2);

  const domain = computed(() => domainOf(ordered.value));
  const trend = computed(() => movingAverageOf(ordered.value));
  const band = computed(() => targetBandOf(ordered.value));

  const range = computed(() =>
    rangeOf([
      ...ordered.value.map((entry): number => entry.kg),
      ...band.value.flatMap((point): number[] => [point.minKg, point.maxKg]),
    ]),
  );

  const rawPoints = computed((): ChartPoint[] =>
    ordered.value.map((entry): ChartPoint =>
      pointOf(entry.date, entry.kg, domain.value, range.value),
    ),
  );
  const trendPoints = computed((): ChartPoint[] =>
    trend.value.map((point): ChartPoint =>
      pointOf(point.date, point.kg, domain.value, range.value),
    ),
  );
  const bandTop = computed((): ChartPoint[] =>
    band.value.map((point): ChartPoint =>
      pointOf(point.date, point.maxKg, domain.value, range.value),
    ),
  );
  const bandBottom = computed((): ChartPoint[] =>
    band.value.map((point): ChartPoint =>
      pointOf(point.date, point.minKg, domain.value, range.value),
    ),
  );

  const trendPath = computed((): string => pathOf(trendPoints.value));
  const trendLength = computed((): number => Math.max(1, lengthOf(trendPoints.value)));
  const bandPolygon = computed((): string => bandPolygonOf(bandTop.value, bandBottom.value));

  const yTicks = computed((): YTick[] => yTicksOf(range.value));

  const shortDateOf = (date: string): string =>
    dayLabelOf(date, locale.value, { day: 'numeric', month: 'short' });

  const xTicks = computed((): XTick[] => xTicksOf(ordered.value, domain.value, shortDateOf));

  const chartLabel = computed((): string => {
    const first = ordered.value[0];
    const last = ordered.value.at(-1);
    if (first === undefined || last === undefined) return t('weight.chart.title');

    return `${t('weight.chart.title')} — ${shortDateOf(first.date)} → ${shortDateOf(last.date)}`;
  });

  return {
    viewBox,
    hasTrend,
    rawPoints,
    trendPath,
    trendLength,
    bandPolygon,
    yTicks,
    xTicks,
    chartLabel,
  };
};
