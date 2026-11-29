import { stemOf, type LocalImages } from '../utils/localImages';

export const imageKinds = ['recipe', 'food', 'equipment'] as const;
export type ImageKind = (typeof imageKinds)[number];
export type Manifest = Partial<Record<ImageKind, Record<string, string>>>;
export type ImageData = { manifest: Manifest; localImages: LocalImages };
export type Found = { file: string; local: LocalImages };

// The photograph manifest and the sizes of the photographs the site serves (about 13 KB, 3.7 KB
// gzipped) used to be written into every page, twice. The prerender now notes, in the state below,
// the photographs the page asked for, and the page carries only those: the photograph of a recipe
// page competes with every byte of the page for the link. The browser loads the whole of it as a
// chunk of its own before it takes the page over (see the image-data plugin) and keeps it in
// `complete`.
//
// Nothing here touches the Nuxt context until a function is CALLED: useImages() is invoked while
// useRecipes() is being evaluated, long before any component exists.
const noImages = (): ImageData => ({ manifest: {}, localImages: {} });

const noted = (): Ref<ImageData> => useState<ImageData>('images:noted', noImages);

// Prerender only: handed over by the server plugin, so the client bundle never imports the data
// statically (it would then sit in the entry script instead of a chunk of its own).
let onServer: ImageData = noImages();

export const provideImageData = (data: ImageData): void => {
  onServer = data;
};

// Browser only: the whole manifest once loaded, then as refreshed from the host.
const complete = shallowRef<ImageData | undefined>();

export const useImageData = (): {
  known: () => ImageData;
  lookUp: (kind: ImageKind, id: string) => Found | undefined;
  localImages: () => LocalImages;
  load: () => Promise<void>;
  replaceManifest: (manifest: Manifest) => void;
} => {
  const known = (): ImageData => (import.meta.client && complete.value) || noted().value;

  return {
    known,
    localImages: (): LocalImages => known().localImages,
    lookUp: (kind, id): Found | undefined => {
      if (import.meta.client) {
        const file = known().manifest[kind]?.[id];
        return file === undefined ? undefined : { file, local: known().localImages };
      }

      // Prerender: the page gets the entries it asked for, and only those.
      const file = onServer.manifest[kind]?.[id];
      if (file === undefined) return undefined;

      const stem = stemOf(file);
      const size = onServer.localImages[kind]?.[stem];
      const seen = noted().value;
      (seen.manifest[kind] ??= {})[id] = file;
      if (size !== undefined) (seen.localImages[kind] ??= {})[stem] = size as [number, number];

      return { file, local: seen.localImages };
    },
    load: async (): Promise<void> => {
      if (complete.value !== undefined) return;

      // Offline with nothing cached, say: the page keeps the photographs it came with.
      const data = await import('virtual:image-data')
        .then((module): ImageData => module.default as ImageData)
        .catch((): undefined => undefined);
      if (data !== undefined) complete.value = data;
    },
    replaceManifest: (manifest): void => {
      complete.value = { manifest, localImages: known().localImages };
    },
  };
};
