import type { CardPalette } from '../canvas/palette.type';

export const testPalette: CardPalette = {
  canvas: 'canvas',
  surface: 'surface',
  border: 'border',
  text: 'text',
  textMuted: 'muted',
  textDimmed: 'dimmed',
  primary: 'primary',
};

// A 2D context double that writes down, in order, every property set and every
// method called: what a drawing function does, without a real canvas.
export const recordingContext = (): { ctx: CanvasRenderingContext2D; calls: string[] } => {
  const calls: string[] = [];
  const state: Record<string, unknown> = {};

  const ctx = new Proxy({} as CanvasRenderingContext2D, {
    get: (_target, name: string): unknown =>
      name in state
        ? state[name]
        : (...args: unknown[]): void => {
            calls.push(`${name}(${args.join(', ')})`);
          },
    set: (_target, name: string, value: unknown): boolean => {
      state[name] = value;
      calls.push(`${name} = ${String(value)}`);
      return true;
    },
  });

  return { ctx, calls };
};
