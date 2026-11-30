export type LeftoverDecision = 'used' | 'declined';

// One side reused for a leftover kept for a chosen slot: where it came from,
// and where it is now standing in for the planned dish.
export type LeftoverAssignment = { origin: MealPointer; target: MealPointer };
