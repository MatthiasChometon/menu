// Generates the dish and ingredient photos with ComfyUI (running on :8188). The
// seed and workflow building are pure (scripts/workflow); this runner drives
// ComfyUI over its HTTP API and writes assets/images/<recipe|food>/<id>.webp.
//
// Usage:
//   pnpm --dir front generate --only chiliChicken,banana
//   pnpm --dir front generate --recipes
//   pnpm --dir front generate --foods
//   pnpm --dir front generate --all --force
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { IMAGES } from './constants';
import { COMFY } from './paths';
import { readJsonAt } from './content';
import type { Prompts } from './generate.type';
import { generateOne } from './generateOne';
import { selectTargets } from './selectTargets';
import type { Workflow } from './workflow';

const main = async (): Promise<number> => {
  const { values } = parseArgs({
    options: {
      recipes: { type: 'boolean', default: false },
      foods: { type: 'boolean', default: false },
      equipment: { type: 'boolean', default: false },
      all: { type: 'boolean', default: false },
      only: { type: 'string' },
      force: { type: 'boolean', default: false },
    },
  });

  const prompts = readJsonAt<Prompts>(join(COMFY, 'prompts.json'));
  const template = readJsonAt<Workflow>(join(COMFY, 'food-photo.api.json'));
  const targets = selectTargets(prompts, values);

  if (targets.length === 0) {
    console.error('Rien a generer. Choisis --recipes, --foods, --all ou --only <ids>.');
    return 1;
  }

  console.log(`${targets.length} image(s) a generer\n`);
  let created = 0;
  for (const [index, [kind, id, subject]] of targets.entries()) {
    process.stdout.write(`[${index + 1}/${targets.length}] ${kind} `);
    if (await generateOne(kind, id, subject, prompts, template, values.force)) created += 1;
  }

  console.log(`\n${created} image(s) creee(s) dans ${IMAGES}`);
  return 0;
};

if (process.argv[1]?.endsWith('generate.ts')) process.exit(await main());
