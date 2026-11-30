const MODULE = 'virtual:image-data';
const RESOLVED = '\0' + MODULE;

// The photograph manifest and the sizes of the photographs the site serves (about 13 KB, 3.7 KB
// gzipped) used to be written into every page, twice: in the runtime config and again in the
// payload. It is a module now: the prerender reads it to write down, in each page, only the
// photographs that page shows, and the browser loads it as a chunk of its own before it takes the
// page over. `moduleSideEffects: false` lets the browser build drop it where it is only imported
// for the prerender.
export const imageDataPlugin = (
  data: unknown,
): {
  name: string;
  enforce: 'pre';
  resolveId: (id: string) => { id: string; moduleSideEffects: false } | undefined;
  load: (id: string) => string | undefined;
} => ({
  name: 'image-data',
  enforce: 'pre',
  resolveId: (id): { id: string; moduleSideEffects: false } | undefined =>
    id === MODULE ? { id: RESOLVED, moduleSideEffects: false } : undefined,
  load: (id): string | undefined =>
    id === RESOLVED
      ? `export default JSON.parse(${JSON.stringify(JSON.stringify(data))});`
      : undefined,
});
