/** The solver returns one flat list of quantities; hands each meal its own slice
 *  back, in the order the sizes were given. */
export const sliceMeals = (quantities: FoodQuantity[], sizes: number[]): FoodQuantity[][] => {
  let cursor = 0;

  return sizes.map((size): FoodQuantity[] => {
    const slice = quantities.slice(cursor, cursor + size);
    cursor += size;

    return slice;
  });
};
