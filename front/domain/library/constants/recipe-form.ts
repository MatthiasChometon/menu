// What a blank recipe sheet starts with. Numbers the reader sees in the form,
// named so the blank sheet and the "add an ingredient" button agree.
export const RECIPE_FORM_DEFAULTS = {
  // A round hundred grams: the unit every nutrition value of the catalogue is given in.
  ingredientGrams: 100,
  prepMinutes: 20,
} as const;
