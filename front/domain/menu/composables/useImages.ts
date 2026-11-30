import {
  imageKinds,
  useImageData,
  type ImageKind,
  type Manifest,
} from '../../../infrastructure/images/composables/useImageData';
import {
  localFallbackOf,
  type LocalImages,
} from '../../../infrastructure/images/utils/localImages';

const isFileMap = (value: unknown): value is Record<string, string> =>
  typeof value === 'object' &&
  value !== null &&
  Object.values(value).every((file): boolean => typeof file === 'string');

// The host's answer is untrusted until it has been through here: only the maps
// of filenames survive, and a body that is not an object is refused outright,
// so the baked-in copy keeps serving.
const manifestFrom = (raw: unknown): Manifest | undefined => {
  if (typeof raw !== 'object' || raw === null) return undefined;

  const entries = Object.entries(raw).filter(
    (entry): entry is [ImageKind, Record<string, string>] =>
      imageKinds.some((kind): boolean => kind === entry[0]) && isFileMap(entry[1]),
  );

  return Object.fromEntries(entries);
};

// Which photograph belongs to which dish, and under which filename. It used to
// be a build-time glob over assets/; the files now live on their own host, so
// the answer comes from a manifest served beside them.
//
// Seeded from the copy baked in at build so the first paint already has its
// pictures, then refreshed from the host so a photo added since shows up
// without anybody rebuilding the site.
//
// Nothing here touches the Nuxt context until a function is CALLED. useImages()
// itself must stay inert: useRecipes() invokes it while its module is being
// evaluated, long before any component exists, and reading the state there
// fails the whole prerender. See useImageData for what the page carries.
const host = (): string => String(useRuntimeConfig().public.imagesBase).replace(/\/+$/, '');

export const useImages = (): {
  recipeImage: (id: string) => string | undefined;
  foodImage: (id: string) => string | undefined;
  equipmentImage: (id: string) => string | undefined;
  everyImage: () => string[];
  localImages: () => LocalImages;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
} => {
  const data = useImageData();
  const urlOf = (kind: ImageKind, id: string): string | undefined => {
    const found = data.lookUp(kind, id);

    // Absent from the manifest means no photograph exists — the caller shows a
    // pictogram. Building a URL anyway would trade a clean fallback for a 404
    // and a flash of broken image.
    if (found === undefined) return undefined;

    // Served by the site itself when the build localised it, from the host otherwise (a photo
    // added since the build).
    return localFallbackOf(kind, found.file, found.local) ?? `${host()}/${kind}/${found.file}`;
  };

  return {
    recipeImage: (id: string): string | undefined => urlOf('recipe', id),
    foodImage: (id: string): string | undefined => urlOf('food', id),
    equipmentImage: (id: string): string | undefined => urlOf('equipment', id),
    // Every photograph the manifest knows about. Only the background warm-up
    // needs this: pages ask for one picture at a time, by identifier.
    everyImage: (): string[] => {
      const { manifest, localImages } = data.known();
      const base = host();

      return imageKinds.flatMap((kind): string[] =>
        Object.values(manifest[kind] ?? {}).map(
          (file): string => localFallbackOf(kind, file, localImages) ?? `${base}/${kind}/${file}`,
        ),
      );
    },
    // The sizes of the photographs the site serves itself: what Thumb and the preloads read.
    localImages: (): LocalImages => data.localImages(),
    load: data.load,
    refresh: async (): Promise<void> => {
      await data.load();

      // A static file on the image host, not the API: useApi (and its auth and
      // error plumbing) has nothing to add here, and a failure just keeps the
      // baked-in manifest.
      const raw: unknown = await $fetch(`${host()}/manifest.json`).catch(
        (): undefined => undefined,
      );
      const fresh = manifestFrom(raw);
      if (fresh !== undefined) data.replaceManifest(fresh);
    },
  };
};
