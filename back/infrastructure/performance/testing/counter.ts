/** A number nobody used before, so each call writes a row of its own. */
let counter = 0;
export const fresh = (): number => {
  counter += 1;

  return counter;
};
