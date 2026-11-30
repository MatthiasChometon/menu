export const budgetOveragePercent = (cost: number, budget: number | undefined): number => {
  if (budget === undefined) return 0;

  return Math.max(0, ((cost - budget) / budget) * 100);
};
