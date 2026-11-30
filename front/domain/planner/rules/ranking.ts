import { RECOMMENDED_COUNT } from '../constants';

export type RankedDish = { id: string; error: number };

// The dishes that would leave the week closest to its targets.
export const topRecommended = (ranked: RankedDish[]): Set<string> =>
  new Set(
    [...ranked]
      .sort((left, right): number => left.error - right.error)
      .slice(0, RECOMMENDED_COUNT)
      .map((entry): string => entry.id),
  );
