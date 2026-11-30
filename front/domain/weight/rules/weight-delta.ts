export type WeightDelta = { label: string; isGain: boolean };

// Against the weigh-in right before it, signed so a glance says "gaining" or
// "losing" without reading the digits. Undefined for the oldest entry, which has
// nothing to be compared with.
export const weightDeltaOf = (
  kg: number,
  previousKg: number | undefined,
): WeightDelta | undefined => {
  if (previousKg === undefined) return undefined;

  const delta = kg - previousKg;

  return { label: `${delta >= 0 ? '+' : ''}${delta.toFixed(1)}`, isGain: delta >= 0 };
};
