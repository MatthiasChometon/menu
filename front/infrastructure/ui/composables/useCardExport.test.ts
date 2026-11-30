import { describe, expect, it, vi } from 'vitest';

describe('useCardExport', () => {
  it('draws nothing and exports nothing without a canvas', async () => {
    const draw = vi.fn(() => Promise.resolve());
    const { download, share } = useCardExport({
      canvas: (): null => null,
      draw,
      filename: (): string => 'card.png',
    });

    await download();

    await expect(share()).resolves.toBe(false);
    expect(draw).not.toHaveBeenCalled();
  });

  it('draws the card afresh before saving it', async () => {
    const canvas = document.createElement('canvas');
    Object.defineProperty(canvas, 'toBlob', { value: undefined, configurable: true });
    const order: string[] = [];
    const { download } = useCardExport({
      canvas: (): HTMLCanvasElement => canvas,
      draw: (): Promise<void> => {
        order.push('draw');
        return Promise.resolve();
      },
      filename: (): string => 'card.png',
    });

    await expect(download()).rejects.toThrow('could not be turned into an image');
    expect(order).toEqual(['draw']);
  });
});
