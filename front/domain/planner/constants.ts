// Every fixed number and table of the planner, grouped by what it tunes. The
// composables and the rules read them from here, so a figure is changed in one
// place and a reader finds it by its name.

// --- The window being composed ---------------------------------------------

export const WINDOW = {
  // How far ahead a window may be composed. Far enough to plan a holiday, short
  // enough that the list stays a list: nobody scrolls to December in August.
  weeksAhead: 5,
  // A window is the next few days, starting today. Seven by default — a week of
  // food — but shorter when someone only wants to plan the days right ahead. It
  // is never longer than seven: past that a weekday would repeat, and the days
  // are stored by weekday.
  defaultLength: 7,
  minLength: 3,
  maxLength: 7,
} as const;

// Indexed by Date.getUTCDay(), Sunday first.
export const WEEKDAYS: readonly DayKey[] = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

// --- Which dishes fill which meals ------------------------------------------

// Which pool fills a meal slot. Lunch and dinner share the savoury dishes: full
// portion at noon, reduced one in the evening. The two afternoon en-cas draw from
// the same merged pool: post-training and the snack were folded into one choice,
// so a dish tagged either way can land in either slot.
export const SLOT_RECIPES: Record<MealSlot, RecipeSlot> = {
  breakfast: 'breakfast',
  postWorkout: 'snack',
  lunch: 'main',
  snack: 'snack',
  dinner: 'main',
};

// The snack group carries both afternoon en-cas from one merged list.
export const GROUP_SLOTS: Record<RecipeSlot, MealSlot[]> = {
  main: ['lunch', 'dinner'],
  breakfast: ['breakfast'],
  postWorkout: ['postWorkout'],
  snack: ['postWorkout', 'snack'],
};

// postWorkout is a slot a day still has, but never a group the composer walks
// through on its own: its dishes are chosen inside the snack group.
export const GROUP_ORDER: readonly RecipeSlot[] = ['main', 'breakfast', 'snack'];

// One screen per meal in the composer. The solver never sees these; it works off
// GROUP_ORDER.
export const STEPS: readonly (readonly RecipeSlot[])[] = [['main'], ['breakfast'], ['snack']];

// The floor on the savoury dishes is two, because lunch and dinner must differ on
// the same day. Everywhere else it is one, but a real one: a day missing a meal
// forces the remaining ones to be scaled beyond what anyone eats, which is when
// the solver clamps and the day falls off target.
//
// The ceilings keep the week cookable: fourteen savoury servings split across
// more than four dishes means cooking single portions, which defeats batch
// cooking.
export const GROUP_LIMITS: Record<RecipeSlot, GroupLimits> = {
  main: { min: 2, max: 4 },
  breakfast: { min: 1, max: 3 },
  postWorkout: { min: 1, max: 3 },
  // Two, because the group fills two slots: a morning collation and an
  // afternoon goûter.
  snack: { min: 2, max: 4 },
};

// What the composer is built on, as the one object usePlannerRules hands out.
export const PLANNER_RULES: PlannerRules = {
  macroOrder: ['kcal', 'protein', 'fat', 'carbs', 'fiber'],
  slotRecipes: SLOT_RECIPES,
  groupSlots: GROUP_SLOTS,
  groupOrder: GROUP_ORDER,
  steps: STEPS,
  limits: GROUP_LIMITS,
  defaultTolerance: { default: 5, kcal: 4, fiber: 12 },
  balanceTolerance: 5,
};

// Which recipes a group offers. Recipes keep their content tag (a dish is still
// a 'postWorkout' or a 'snack' in the file), but the snack group pools both:
// the reader picks afternoon en-cas from one list, no post-training framing.
export const GROUP_RECIPE_SLOTS: Record<RecipeSlot, readonly RecipeSlot[]> = {
  main: ['main'],
  breakfast: ['breakfast'],
  postWorkout: ['postWorkout'],
  snack: ['snack', 'postWorkout'],
};

// What a dish is built around, worked out from its ingredients rather than
// declared in the content: nobody should have to tag ninety-six recipes by hand
// for a filter, and the answer is already in the shopping list.
export const DISH_KIND_FOODS: Record<'fish' | 'meat', readonly string[]> = {
  fish: ['salmon', 'cod', 'shrimp', 'tunaTin', 'mackerelTin', 'sardinesTin'],
  meat: ['chickenBreast', 'turkeyBreast', 'leanBeef', 'porkTenderloin', 'ham'],
};

// --- The macro solver -------------------------------------------------------

// A portion has to stay something a human eats. Beyond these the answer is not
// "weigh more rice", it is "the dishes chosen cannot make this day".
export const MACRO_SCALE = { min: 0.35, max: 2.5 } as const;

// Vegetables stretch further than the rest, in both directions: a plate with
// three times the greens is an ordinary plate, where three times the rice is
// not. This is what gives fibre enough room to be met.
export const VEGETABLE_SCALE = { min: 0.4, max: 3.5 } as const;

export const KCAL_PER_GRAM = { protein: 4, fat: 9, carbs: 4 } as const;

// What separates the fibre lever from everything else. The aisle alone would
// take the fruit with it, and a 250 g banana is not the same proposition as
// 250 g of courgette; in this catalogue the vegetables stop at 45 kcal and the
// fruit starts at 47.
export const VEGETABLE_FOOD = { aisle: 'produce', maxKcal: 45 } as const;

// The levers that land exactly on their macro, and the macros they answer for.
export const MACRO_LEVERS: readonly MacroGroup[] = ['protein', 'fat', 'carbs'];
export const MACRO_EQUATIONS: readonly Nutrient[] = ['protein', 'fat', 'carbs'];

// --- Scoring ----------------------------------------------------------------

// Protein counts double. Weighing every macro alike lets a swap trade protein
// away to tidy up fat and carbohydrate, which on a bulk is the one trade not
// worth making: the rest of the plan is built around the protein figure.
export const MACRO_WEIGHT: Partial<Record<keyof Macros, number>> = { protein: 2, kcal: 1.5 };

// What a day costs the ranking beyond its macro gaps: a day the solver could
// not make is far worse than any gap, and a gap already inside tolerance is
// discounted rather than ignored, so a swap still prefers the middle of the
// range to its edge.
export const DAY_ERROR = { impossiblePenalty: 100, withinToleranceDivisor: 4 } as const;

// On the same percentage scale as a macro's gap, so it weighs into a
// candidate's score without needing its own units. A budget nobody set
// penalises nothing: the generator only leans on cost once the reader has
// said what it should be. A soft lean, not a wall — a dish that fixes a
// real macro shortfall can still outweigh a modest overspend.
export const BUDGET_WEIGHT = 1;

// A slice of ranking longer than this lets the page breathe before the next one:
// a task past 50 ms is what the browser counts as blocking.
export const SLICE_BUDGET_MS = 25;

// How many dishes are marked as recommended in a group.
export const RECOMMENDED_COUNT = 3;

// --- History of composed weeks ----------------------------------------------

// Enough to look back a couple of windows and pick a duplicate from, without
// the list growing forever on a device nobody clears.
export const MAX_HISTORY_ENTRIES = 8;

// How many past weeks the generator looks at by default to avoid repeating
// itself, when the reader has not set their own window. Any deeper and "you
// just had this" stops being true; any shallower and a handful of dishes
// still feels like it is on loop every fortnight.
export const DEFAULT_VARIETY_WINDOW_WEEKS = 3;

// The heaviest a repeat can weigh against a dish that has not shown up
// recently, reached only by a dish used in the very last composed week.
export const PEAK_REPEAT_PENALTY = 20;

export const DEFAULT_HISTORY_SETTINGS: HistorySettings = { varietyWindowWeeks: undefined };

// --- Preferences ------------------------------------------------------------

export const DEFAULT_PREFERENCES: PlannerPreferences = {
  excludedKinds: [],
  maxPrepMinutes: undefined,
  maxRepeatsPerWeek: undefined,
  weeklyBudget: undefined,
};

// --- Swaps and the household ------------------------------------------------

// How many improve passes a day gets before it is left as it is.
export const MAX_SWAP_PASSES = 4;

// Wider than the composer's own five percent: portions are rounded to the
// gramme for each person, and a household of four accumulates that rounding.
// Flagging it would blame the reader for arithmetic they cannot change.
export const HOUSEHOLD_TOLERANCE = 8;

// Past two, a list stops being read and starts being skipped.
export const MOST_GAPS_WORTH_NAMING = 2;

// --- The composer page ------------------------------------------------------

// How long the save button says "saved". Long enough to be noticed while looking
// down at a phone, short enough not to hide the button's real purpose.
export const JUST_SAVED_MS = 2500;

// --- The preferences panel --------------------------------------------------

// Only the savoury dishes come in fish, meat and vegetable, the same three kinds
// the picker itself filters by.
export const AVOIDABLE_KINDS: readonly DishKind[] = ['fish', 'meat', 'veggie'];

// A short, sensible spread rather than a free number field: a limit nobody
// asked for is easier to reach for as a chip than to type out.
export const PREP_PRESETS: readonly number[] = [15, 20, 30, 45];
export const REPEAT_PRESETS: readonly number[] = [2, 3, 4];
export const WINDOW_PRESETS: readonly number[] = [2, 3, 4, 6];

// --- The dish picker --------------------------------------------------------

// Only the savoury dishes are numerous enough to need narrowing, and only they
// come in fish, meat and vegetable. Offering the same chips on a list of skyr
// bowls would be noise.
export const DISH_FILTERS: readonly DishFilter[] = ['all', 'fish', 'meat', 'veggie', 'quick'];
