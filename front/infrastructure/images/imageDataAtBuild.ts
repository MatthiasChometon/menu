import { existsSync, readFileSync } from 'node:fs';

// The photographs live on o2switch, not in the bundle. Two things follow, and
// they pull against each other:
//
//   - the site is prerendered, so it has to know the filenames at build time or
//     every card paints a pictogram first and swaps to a photo a moment later;
//   - a photo added later must appear WITHOUT rebuilding, which is the whole
//     reason they left the repository.
//
// So the manifest is read twice: baked in at build for the first paint, and
// refreshed in the browser for anything added since. A build with no network
// falls back to an empty manifest and the runtime read carries it.
export const imagesBase = process.env.NUXT_PUBLIC_IMAGES_BASE ?? 'https://images.menu.mtxlab.xyz';

export type ImageManifest = Record<string, Record<string, string>>;
export type ImageData = {
  manifest: ImageManifest;
  localImages: Record<string, Record<string, number[]>>;
};

const isFileMap = (value: unknown): value is Record<string, string> =>
  typeof value === 'object' &&
  value !== null &&
  Object.values(value).every((file): boolean => typeof file === 'string');

// The file also carries a version number beside the maps of filenames: only the
// maps are kept, instead of refusing the whole file (which baked in an empty
// manifest and shipped every page with a pictogram and no preload).
export const imageManifestFrom = (value: unknown): ImageManifest => {
  if (typeof value !== 'object' || value === null) return {};

  return Object.fromEntries(Object.entries(value).filter(([, files]) => isFileMap(files)));
};

const manifestAtBuild = async (): Promise<ImageManifest> => {
  try {
    const response = await fetch(`${imagesBase}/manifest.json`, {
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return {};
    const manifest: unknown = await response.json();
    return imageManifestFrom(manifest);
  } catch {
    // Offline, or the host is down: the pages still build, and the browser
    // fetches the manifest itself. Failing the build over a picture would be
    // the wrong trade.
    return {};
  }
};

// Written by `localizeImages.ts` before the build: the sizes of the photographs the site serves
// itself. Absent (offline build): every picture keeps coming from the host, as before.
const localImagesAtBuild = (): ImageData['localImages'] =>
  existsSync('public/img/images.json')
    ? (JSON.parse(readFileSync('public/img/images.json', 'utf8')) as ImageData['localImages'])
    : {};

const read = async (): Promise<ImageData> => {
  const hostManifest = await manifestAtBuild();
  const localImages = localImagesAtBuild();

  // Listed by the host but not localised (404 there): left out, so no page points a browser back at it.
  const manifest: ImageManifest =
    Object.keys(localImages).length > 0
      ? Object.fromEntries(
          Object.entries(hostManifest).map(([kind, files]) => [
            kind,
            Object.fromEntries(
              Object.entries(files).filter(
                ([, file]) => localImages[kind]?.[file.replace(/\.[^.]+$/, '')] !== undefined,
              ),
            ),
          ]),
        )
      : hostManifest;

  return { manifest, localImages };
};

// Read once: the root config and the images layer both ask for it.
let cached: Promise<ImageData> | undefined;
export const imageDataAtBuild = (): Promise<ImageData> => (cached ??= read());
