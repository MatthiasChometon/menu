import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

// The GraphQL operations the tests send are real documents, one per file, kept in the
// `testing/` folder of the slice that owns the operation and named after it
// (`domain/weight/testing/addWeightEntry.graphql`). `graphql-documents.test.ts` checks each
// of them against the generated schema, so a renamed field fails there and not in a request.

const ROOTS = ['domain', 'infrastructure'];
const EXTENSION = '.graphql';

const inside = (folder: string): string[] =>
  readdirSync(folder, { withFileTypes: true }).flatMap((entry): string[] => {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) return entry.name === 'node_modules' ? [] : inside(path);

    return entry.name.endsWith(EXTENSION) && folder.endsWith('testing') ? [path] : [];
  });

/** Every test document of the back, by file path. */
export const documentFiles = (): string[] =>
  ROOTS.flatMap((root): string[] => inside(join(process.cwd(), root))).sort();

/** The name of a document is its file name without the extension. */
export const nameOf = (file: string): string => {
  return basename(file, EXTENSION);
};

/** The text of the document called `name`; two files with one name are refused. */
export const graphqlDocument = (name: string): string => {
  const files = documentFiles().filter((file): boolean => nameOf(file) === name);
  const [only, ...others] = files;
  if (only === undefined) throw new Error(`No GraphQL document called ${name}.`);
  if (others.length > 0) throw new Error(`Several GraphQL documents are called ${name}.`);

  return readFileSync(only, 'utf8');
};
