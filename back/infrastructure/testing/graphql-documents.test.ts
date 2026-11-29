import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildSchema, parse, validate } from 'graphql';
import { describe, expect, it } from 'vitest';
import { documentFiles, nameOf } from './graphql-documents';

// The documents the tests send are checked against the schema the app generated
// (`infrastructure/graphql/schema.gql`): a field renamed or removed in the code fails here,
// once, naming the file, instead of as an opaque 400 in whichever e2e test sends it.

const schema = buildSchema(
  readFileSync(join(process.cwd(), 'infrastructure/graphql/schema.gql'), 'utf8'),
);

const files = documentFiles();

describe('the GraphQL documents of the tests', () => {
  it('are found', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it('are named once each, so a name tells which document it is', () => {
    const names = files.map(nameOf);

    expect(names.filter((name, index): boolean => names.indexOf(name) !== index)).toEqual([]);
  });

  it.each(files.map((file): [string, string] => [file.slice(process.cwd().length + 1), file]))(
    '%s is valid against the schema',
    (_label, file) => {
      const errors = validate(schema, parse(readFileSync(file, 'utf8')));

      expect(errors.map((error): string => error.message)).toEqual([]);
    },
  );
});
