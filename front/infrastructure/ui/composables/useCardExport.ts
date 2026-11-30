// Saving and sharing a card always start from a fresh drawing, so the file is
// the card as it is on screen right now.
export const useCardExport = (options: {
  canvas: () => HTMLCanvasElement | null;
  draw: () => Promise<void>;
  filename: () => string;
}): {
  download: () => Promise<void>;
  share: () => Promise<boolean>;
} => {
  const { downloadOrFail, shareOrFail } = useCardCanvas();

  const download = async (): Promise<void> => {
    const canvas = options.canvas();
    if (canvas === null) return;
    await options.draw();
    await downloadOrFail(canvas, options.filename());
  };

  const share = async (): Promise<boolean> => {
    const canvas = options.canvas();
    if (canvas === null) return false;
    await options.draw();
    return shareOrFail(canvas, options.filename());
  };

  return { download, share };
};
