// A gap in percent, signed only when it is positive: the minus comes with the
// number already.
export const gapLabel = (gapPercent: number): string => {
  const sign = gapPercent > 0 ? '+' : '';
  return `${sign}${Math.round(gapPercent)} %`;
};

// Signed, because a macro can be over as easily as under.
export const gainLabel = (gain: number): string => `${gain > 0 ? '+' : ''}${Math.round(gain)}`;
