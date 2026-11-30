import { canShareFiles, downloadOrFail, shareOrFail } from '../canvas/export';

// The shareable cards drawn across the app — the weekly recap, the monthly
// recap — sit on the same canvas: the same size, the same framed surface, the
// same footer (all in `../canvas`), and the same save-and-share plumbing. Only
// what fills the frame differs.
export const useCardCanvas = (): {
  downloadOrFail: (canvas: HTMLCanvasElement, filename: string) => Promise<void>;
  shareOrFail: (canvas: HTMLCanvasElement, filename: string) => Promise<boolean>;
  canShareFiles: () => boolean;
} => ({ downloadOrFail, shareOrFail, canShareFiles });
