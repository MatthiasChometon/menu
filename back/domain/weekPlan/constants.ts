// The API cannot check that a recipe exists: the catalogue is site content, not
// a table, and a chosen dish may equally be a signed-in reader's own recipe,
// which is a UUID rather than a plain word. It can still refuse anything that
// is not shaped like either, which is what keeps junk out of the column.
export const RECIPE_ID = /^[A-Za-z0-9][A-Za-z0-9-]{0,63}$/;

// Five meals a day; more means the caller is inventing slots.
export const MAX_MEALS_PER_DAY = 5;

export const MAX_DAYS_PER_WEEK = 7;

// YYYY-MM-DD.
export const WEEK_OF_LENGTH = 10;
