import { existsSync } from 'node:fs';
import { readContent } from '../../../infrastructure/asset/scripts/content';
import { PANTRY } from './constants';
import type { PantryFile, PantryRow } from './scripts.type';

export const printRows = (rows: PantryRow[], week: string): void => {
  console.log(`APRES LA SEMAINE ${week} — ce qu'il restera\n`);

  console.log('Se garde (a deduire de la prochaine commande) :');
  for (const row of rows.filter((row): boolean => row.keeps && row.left > 0)) {
    console.log(
      `  ${row.food.name.fr.padEnd(28)} ${String(row.left).padStart(5)} ${row.food.unit.padEnd(3)}` +
        `  (achete ${row.purchased}, utilise ${row.used})`,
    );
  }

  const perishable = rows.filter((row): boolean => !row.keeps && row.left > 0);
  if (perishable.length > 0) {
    console.log('\nA consommer, pas compte en stock (frais) :');
    for (const row of perishable)
      console.log(
        `  ${row.food.name.fr.padEnd(28)} ${String(row.left).padStart(5)} ${row.food.unit}`,
      );
  }

  const short = rows.filter((row): boolean => row.left === 0 && row.used > row.purchased);
  if (short.length > 0) {
    console.log('\nJuste ou insuffisant :');
    for (const row of short)
      console.log(`  ${row.food.name.fr.padEnd(28)} besoin ${row.used}, achete ${row.purchased}`);
  }
};

export const showStock = (): number => {
  if (!existsSync(PANTRY)) {
    console.log('aucun stock enregistre');
    return 0;
  }
  const pantry = readContent<PantryFile>('pantry.json');
  console.log(`STOCK apres la semaine ${pantry.afterWeek}`);
  for (const [id, amount] of Object.entries(pantry.items ?? {}).sort(
    (left, right): number => right[1] - left[1],
  )) {
    console.log(`  ${id.padEnd(20)} ${amount}`);
  }
  return 0;
};
