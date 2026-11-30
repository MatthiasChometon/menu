// Validates a week's menu against its nutrition targets and, with --courses,
// prints the aisle-sorted shopping list. All the maths lives in the menu domain
// (buildMenu / verdict); this runner only reads the files and renders the report.
//
// Usage:
//   pnpm --dir front check domain/menu/content/menus/2026-08-03.json
//   pnpm --dir front check domain/menu/content/menus/2026-08-03.json --courses --detail
import { parseArgs } from 'node:util';
import { alertsOf } from './report/alertsOf';
import { printReport } from './report/printReport';
import { printShopping } from './report/printShopping';
import { buildMenuAt } from './loader';

const main = (): number => {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      courses: { type: 'boolean', default: false },
      detail: { type: 'boolean', default: false },
    },
  });

  const menuPath = positionals[0];
  if (menuPath === undefined) {
    console.error('Usage: pnpm --dir front check <menu.json> [--courses] [--detail]');
    return 2;
  }

  const menu = buildMenuAt(menuPath);
  printReport(menu, values.detail);

  const alerts = alertsOf(menu);
  if (alerts.length > 0) {
    console.log('\nA CORRIGER (hors tolerance):');
    for (const alert of alerts) console.log(`  - ${alert}`);
  } else {
    console.log('\nTous les jours sont dans la tolerance. Menu valide.');
  }

  if (values.courses) printShopping(menu);
  return alerts.length > 0 ? 1 : 0;
};

if (process.argv[1]?.endsWith('check.ts')) process.exit(main());
