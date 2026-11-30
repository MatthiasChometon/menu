import { DAILY_TARGETS, MICRO_KEYS, UNITS } from '../constants/micros';

const emptyMicros = (): Micros => ({
  iron: 0,
  zinc: 0,
  magnesium: 0,
  calcium: 0,
  potassium: 0,
  vitaminC: 0,
  vitaminD: 0,
  omega3: 0,
});

const microsOfQuantities = (quantities: FoodQuantity[]): Micros =>
  quantities.reduce((total, { food, grams }): Micros => {
    const scaled = emptyMicros();
    for (const key of MICRO_KEYS) scaled[key] = total[key] + (food.micros[key] * grams) / 100;
    return scaled;
  }, emptyMicros());

export const useMicros = (): {
  microsOfQuantities: (quantities: FoodQuantity[]) => Micros;
  highlightsOf: (micros: Micros, minimumPercent?: number) => MicroHighlight[];
  dailyTargets: Micros;
  unitOf: (key: MicroKey) => string;
} => ({
  microsOfQuantities,
  // A portion is worth mentioning only when it moves the needle: below a sixth
  // of the day's target, listing it would be noise.
  highlightsOf: (micros: Micros, minimumPercent = 15): MicroHighlight[] =>
    MICRO_KEYS.map((key): MicroHighlight => {
      const target = DAILY_TARGETS[key];
      return {
        key,
        amount: micros[key],
        unit: UNITS[key],
        percentOfTarget: target === 0 ? 0 : (micros[key] / target) * 100,
      };
    })
      .filter((highlight): boolean => highlight.percentOfTarget >= minimumPercent)
      .sort((left, right): number => right.percentOfTarget - left.percentOfTarget),
  dailyTargets: DAILY_TARGETS,
  unitOf: (key: MicroKey): string => UNITS[key],
});
