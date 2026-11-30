export const repeat = async (
  count: number,
  work: (index: number) => Promise<void>,
): Promise<void> => {
  for (let index = 0; index < count; index += 1) await work(index);
};
