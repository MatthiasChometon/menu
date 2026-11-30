export type MacroGroup = 'protein' | 'fat' | 'carbs' | 'vegetable';

export type SolvedQuantity = FoodQuantity & { group: MacroGroup };

export type SolverOutcome = {
  quantities: SolvedQuantity[];
  /** What the day now adds up to. */
  macros: Macros;
  /** The multipliers applied, for explaining the result. */
  scales: Record<MacroGroup, number>;
  /** True when a lever had to be clamped, so the targets were not fully met. */
  clamped: boolean;
};

export type Nutrient = 'protein' | 'fat' | 'carbs' | 'fiber';

/** The three macro equations: each row a macro, each column a lever, and what
 *  the day has to add up to on the right. */
export type MacroSystem = { matrix: number[][]; right: number[] };

/** What solving the system gave around one vegetable scale. */
export type MacroAttempt = { raw: Record<MacroGroup, number>; solved: boolean };
