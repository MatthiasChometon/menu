import { describe, expect, it, vi } from 'vitest';

describe('useCardExport', () => {
  const downloadOrFail = vi.fn(() => Promise.resolve());
  const shareOrFail = vi.fn(() => Promise.resolve(true));

  it('draws nothing and exports nothing without a canvas', async () => {
    const draw = vi.fn(() => Promise.resolve());
    const { download, share } = useCardExport({
      canvas: (): null => null,
      draw,
      filename: (): string => 'card.png',
      downloadOrFail,
      shareOrFail,
    });

    await download();

    await expect(share()).resolves.toBe(false);
    expect(draw).not.toHaveBeenCalled();
  });

  it('draws the card afresh, then hands it over to be saved or shared', async () => {
    const canvas = document.createElement('canvas');
    const order: string[] = [];
    downloadOrFail.mockImplementation((): Promise<void> => {
      order.push('download');
      return Promise.resolve();
    });
    const { download, share } = useCardExport({
      canvas: (): HTMLCanvasElement => canvas,
      draw: (): Promise<void> => {
        order.push('draw');
        return Promise.resolve();
      },
      filename: (): string => 'card.png',
      downloadOrFail,
      shareOrFail,
    });

    await download();
    await expect(share()).resolves.toBe(true);

    expect(order).toEqual(['draw', 'download', 'draw']);
    expect(shareOrFail).toHaveBeenCalledWith(canvas, 'card.png');
  });
});
