import {
  CONCURRENCY,
  IDLE_FALLBACK_MS,
  READER_EVENTS,
  START_DELAY_MS,
} from '../constants/warm-images';

type SaverConnection = { saveData?: boolean; effectiveType?: string };

export const shouldHoldBack = (): boolean => {
  const connection = (navigator as Navigator & { connection?: SaverConnection }).connection;
  if (connection === undefined) return false;

  // Data saver on, or a connection that would take minutes: downloading eight
  // megabytes nobody asked for would be taking a decision that is not ours.
  return connection.saveData === true || ['slow-2g', '2g'].includes(connection.effectiveType ?? '');
};

export const whenIdle = (run: () => void): void => {
  let started = false;
  const fallback = setTimeout((): void => start(), IDLE_FALLBACK_MS);

  const start = (): void => {
    if (started) return;
    started = true;
    clearTimeout(fallback);
    READER_EVENTS.forEach((name): void => window.removeEventListener(name, start));
    setTimeout(run, START_DELAY_MS);
  };

  READER_EVENTS.forEach((name): void => window.addEventListener(name, start, { passive: true }));
};

// An Image rather than fetch(): the service worker keeps photographs under a
// rule that matches requests whose destination is an image, and a bare fetch
// would be fetched and then not kept — the one thing this must not do.
const load = (url: string): Promise<void> =>
  new Promise((resolve): void => {
    const image = new Image();
    if (new URL(url, location.href).origin !== location.origin) image.crossOrigin = 'anonymous';
    image.onload = (): void => resolve();
    image.onerror = (): void => resolve();
    image.src = url;
  });

export const warm = async (urls: string[]): Promise<void> => {
  const queue = [...urls];

  // A handful of workers rather than all at once: the point is to stay behind
  // whatever the reader does next, not to race it.
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async (): Promise<void> => {
      for (let next = queue.shift(); next !== undefined; next = queue.shift()) {
        await load(next);
      }
    }),
  );
};
