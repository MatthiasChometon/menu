import { readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { MANIFEST_FILE } from './constants';
import type { Kind } from './kind.type';
import type { Manifest } from './manifest.type';

/** Points the entry at a new file and returns the file it used to point at. */
export const recordInManifest = async (
  root: string,
  kind: Kind,
  id: string,
  name: string,
): Promise<string | undefined> => {
  const path = join(root, MANIFEST_FILE);
  const manifest = JSON.parse(await readFile(path, 'utf8')) as Manifest;

  const previous = manifest[kind]?.[id];
  manifest[kind] = { ...(manifest[kind] ?? {}), [id]: name };

  // Written beside and moved into place: a reader fetching the manifest
  // mid-write would otherwise get half a file, and the site would lose every
  // photograph at once.
  const staging = `${path}.${process.pid}.tmp`;
  await writeFile(staging, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  await rename(staging, path);

  return previous;
};
