import type { WeightEntry } from '../types/weight.type';

export type ChartPoint = { x: number; y: number };
export type ChartDomain = { minDate: string; maxDate: string };
export type ChartRange = { min: number; max: number };
export type YTick = { y: number; label: string };
export type XTick = { x: number; label: string; anchor: 'start' | 'middle' | 'end' };

const WIDTH = 320;
const HEIGHT = 160;

// Pure SVG geometry — no Vue, no i18n — so the drawing math can be checked
// without a browser, the same reasoning as the planner's gauge. The chart
// component only ever turns dates and kilograms into points here, then reads
// them back as coordinates.
export const useWeightChart = (): {
  viewBox: { width: number; height: number };
  scaleXOf: (date: string, domain: ChartDomain) => number;
  rangeOf: (values: number[]) => ChartRange;
  scaleYOf: (kg: number, range: ChartRange) => number;
  pathOf: (points: ChartPoint[]) => string;
  lengthOf: (points: ChartPoint[]) => number;
  bandPolygonOf: (top: ChartPoint[], bottom: ChartPoint[]) => string;
  domainOf: (ordered: WeightEntry[]) => ChartDomain;
  pointOf: (date: string, kg: number, domain: ChartDomain, range: ChartRange) => ChartPoint;
  yTicksOf: (range: ChartRange) => YTick[];
  xTicksOf: (
    ordered: WeightEntry[],
    domain: ChartDomain,
    labelOf: (date: string) => string,
  ) => XTick[];
} => {
  const { daysBetween } = useWeightDates();

  const scaleXOf = (date: string, domain: ChartDomain): number => {
    const span = daysBetween(domain.minDate, domain.maxDate);
    if (span <= 0) return WIDTH / 2;

    return (daysBetween(domain.minDate, date) / span) * WIDTH;
  };

  // A little headroom above and below the data, so a point never sits right
  // on the frame and a flat week is not stretched into a dramatic climb.
  const rangeOf = (values: number[]): ChartRange => {
    if (values.length === 0) return { min: 0, max: 1 };

    const min = Math.min(...values);
    const max = Math.max(...values);
    const padding = Math.max(1, (max - min) * 0.2);

    return { min: min - padding, max: max + padding };
  };

  const scaleYOf = (kg: number, range: ChartRange): number => {
    const span = range.max - range.min;
    if (span <= 0) return HEIGHT / 2;

    return HEIGHT - ((kg - range.min) / span) * HEIGHT;
  };

  const pathOf = (points: ChartPoint[]): string =>
    points
      .map(
        (point, index): string =>
          `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`,
      )
      .join(' ');

  // Sum of the straight segments — exact for a polyline, and what
  // `stroke-dasharray`/`stroke-dashoffset` need to draw the line in on
  // mount without an animation library.
  const lengthOf = (points: ChartPoint[]): number =>
    points.reduce(
      (walked, point): { length: number; previous: ChartPoint } => ({
        length:
          walked.length + Math.hypot(point.x - walked.previous.x, point.y - walked.previous.y),
        previous: point,
      }),
      // Starting on the first point makes its own segment zero long.
      { length: 0, previous: points[0] ?? { x: 0, y: 0 } },
    ).length;

  const bandPolygonOf = (top: ChartPoint[], bottom: ChartPoint[]): string => {
    if (top.length < 2 || bottom.length < 2) return '';

    const asPairs = (points: ChartPoint[]): string[] =>
      points.map((point): string => `${point.x.toFixed(1)},${point.y.toFixed(1)}`);

    return [...asPairs(top), ...asPairs([...bottom].reverse())].join(' ');
  };

  const domainOf = (ordered: WeightEntry[]): ChartDomain => {
    const first = ordered[0];
    const last = ordered.at(-1) ?? first;

    return { minDate: first?.date ?? '', maxDate: last?.date ?? '' };
  };

  const pointOf = (
    date: string,
    kg: number,
    domain: ChartDomain,
    range: ChartRange,
  ): ChartPoint => ({
    x: scaleXOf(date, domain),
    y: scaleYOf(kg, range),
  });

  const yTicksOf = (range: ChartRange): YTick[] => {
    const { min, max } = range;

    return [max, (min + max) / 2, min].map((kg): YTick => ({
      y: scaleYOf(kg, range),
      label: kg.toFixed(1),
    }));
  };

  // Anchored outward at each end rather than centred on the point: a centred
  // label at x=0 or x=width spills half its width past the frame, which is
  // exactly what clipped the last date before this.
  const xTicksOf = (
    ordered: WeightEntry[],
    domain: ChartDomain,
    labelOf: (date: string) => string,
  ): XTick[] => {
    const first = ordered[0];
    const last = ordered.at(-1);
    if (first === undefined || last === undefined) return [];
    if (first.date === last.date)
      return [{ x: scaleXOf(first.date, domain), label: labelOf(first.date), anchor: 'middle' }];

    return [
      { x: scaleXOf(first.date, domain), label: labelOf(first.date), anchor: 'start' },
      { x: scaleXOf(last.date, domain), label: labelOf(last.date), anchor: 'end' },
    ];
  };

  return {
    viewBox: { width: WIDTH, height: HEIGHT },
    scaleXOf,
    rangeOf,
    scaleYOf,
    pathOf,
    lengthOf,
    bandPolygonOf,
    domainOf,
    pointOf,
    yTicksOf,
    xTicksOf,
  };
};
