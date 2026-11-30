import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { dropLocalFontSources } from '../dropLocalFontSources';

// Run after `nuxt generate`: removes the local() sources of the self-hosted font faces, which the
// pages inline and the stylesheets carry. See dropLocalFontSources.ts for why.
const OUTPUT = '.output/public';

const filesUnder = (directory: string): string[] =>
  readdirSync(directory).flatMap((name): string[] => {
    const path = join(directory, name);
    return statSync(path).isDirectory() ? filesUnder(path) : [path];
  });

filesUnder(OUTPUT)
  .filter((path): boolean => /\.(html|css)$/.test(path))
  .forEach((path): void => {
    const before = readFileSync(path, 'utf8');
    const after = dropLocalFontSources(before);
    if (after !== before) writeFileSync(path, after);
  });
