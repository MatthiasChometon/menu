// Gaussian elimination with partial pivoting. Cramer's rule was readable at
// 3×3 and is not at 4×4, and the pivoting is what keeps a day whose levers
// are nearly proportional from dividing by very nearly nothing.
export const solveLinear = (matrix: number[][], right: number[]): number[] | undefined => {
  const size = right.length;
  const rows = matrix.map((row, index): number[] => [...row, right[index] ?? 0]);

  for (let column = 0; column < size; column += 1) {
    let pivot = column;
    for (let row = column + 1; row < size; row += 1) {
      if (Math.abs(rows[row]?.[column] ?? 0) > Math.abs(rows[pivot]?.[column] ?? 0)) pivot = row;
    }

    const pivotRow = rows[pivot];
    const currentRow = rows[column];
    if (pivotRow === undefined || currentRow === undefined) return undefined;
    rows[column] = pivotRow;
    rows[pivot] = currentRow;

    const head = rows[column]?.[column] ?? 0;
    // Singular: a lever contributes nothing the others do not already, which
    // is a day with no fat source, or no vegetable at all.
    if (Math.abs(head) < 1e-9) return undefined;

    for (let row = column + 1; row < size; row += 1) {
      const factor = (rows[row]?.[column] ?? 0) / head;
      if (factor === 0) continue;
      for (let position = column; position <= size; position += 1) {
        const target = rows[row];
        if (target === undefined) continue;
        target[position] = (target[position] ?? 0) - factor * (rows[column]?.[position] ?? 0);
      }
    }
  }

  const answer = Array.from({ length: size }, (): number => 0);
  for (let row = size - 1; row >= 0; row -= 1) {
    let sum = rows[row]?.[size] ?? 0;
    for (let column = row + 1; column < size; column += 1) {
      sum -= (rows[row]?.[column] ?? 0) * (answer[column] ?? 0);
    }
    answer[row] = sum / (rows[row]?.[row] ?? 1);
  }

  return answer.every((value): boolean => Number.isFinite(value)) ? answer : undefined;
};
