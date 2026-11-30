// Saving and sharing a card always start from a fresh drawing, so the file is
// the card as it is on screen right now. The card says how it is captured and
// shared (its own `useCardCanvas` facade), this only orders the steps.
export const useCardExport = (options: {
  canvas: () => HTMLCanvasElement | null;
  draw: () => Promise<void>;
  filename: () => string;
  downloadOrFail: (canvas: HTMLCanvasElement, filename: string) => Promise<void>;
  shareOrFail: (canvas: HTMLCanvasElement, filename: string) => Promise<boolean>;
}): {
  download: () => Promise<void>;
  share: () => Promise<boolean>;
} => {
  const download = async (): Promise<void> => {
    const canvas = options.canvas();
    if (canvas === null) return;
    await options.draw();
    await options.downloadOrFail(canvas, options.filename());
  };

  const share = async (): Promise<boolean> => {
    const canvas = options.canvas();
    if (canvas === null) return false;
    await options.draw();
    return options.shareOrFail(canvas, options.filename());
  };

  return { download, share };
};
