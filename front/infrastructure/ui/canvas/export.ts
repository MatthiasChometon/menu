import { CARD_CAPTURE_FAILED, CARD_IMAGE_TYPE } from './constants';

const toPngBlob = (canvas: HTMLCanvasElement): Promise<Blob | undefined> =>
  new Promise((resolve): void => {
    // A canvas that could not be captured has no toBlob.
    if (typeof canvas.toBlob !== 'function') {
      resolve(undefined);
      return;
    }
    canvas.toBlob((blob): void => resolve(blob ?? undefined), CARD_IMAGE_TYPE);
  });

const saveBlob = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

// A reader closing the native share sheet throws AbortError: not a failure,
// just a change of mind.
const isCancellation = (failure: unknown): boolean =>
  failure instanceof DOMException && failure.name === 'AbortError';

export const canShareFiles = (): boolean =>
  typeof navigator !== 'undefined' &&
  typeof navigator.share === 'function' &&
  typeof navigator.canShare === 'function';

// A card that could not be captured raises, so the caller can say so instead
// of leaving the reader with a button that did nothing.
export const downloadOrFail = async (
  canvas: HTMLCanvasElement,
  filename: string,
): Promise<void> => {
  const blob = await toPngBlob(canvas);
  if (blob === undefined) throw new Error(CARD_CAPTURE_FAILED);

  saveBlob(blob, filename);
};

// False when sharing is unavailable or the reader cancelled; a share that
// genuinely failed raises.
export const shareOrFail = async (
  canvas: HTMLCanvasElement,
  filename: string,
): Promise<boolean> => {
  if (!canShareFiles()) return false;

  const blob = await toPngBlob(canvas);
  if (blob === undefined) throw new Error(CARD_CAPTURE_FAILED);

  const file = new File([blob], filename, { type: CARD_IMAGE_TYPE });
  if (!navigator.canShare({ files: [file] })) return false;

  try {
    await navigator.share({ files: [file], title: filename });
    return true;
  } catch (failure) {
    if (isCancellation(failure)) return false;
    throw failure;
  }
};
