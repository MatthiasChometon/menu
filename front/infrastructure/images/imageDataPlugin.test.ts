import { describe, expect, it } from 'vitest';
import { imageDataPlugin } from './imageDataPlugin';
import { imageManifestFrom } from './imageDataAtBuild';

describe('imageDataPlugin', () => {
  it('serves the data as a module that can be dropped where it is unused', () => {
    const plugin = imageDataPlugin({ manifest: { recipe: { a: 'a.webp' } }, localImages: {} });

    const resolved = plugin.resolveId('virtual:image-data');

    expect(resolved?.moduleSideEffects).toBe(false);
    expect(resolved && plugin.load(resolved.id)).toContain('a.webp');
  });

  it('ignores every other module', () => {
    const plugin = imageDataPlugin({});

    expect(plugin.resolveId('./other')).toBeUndefined();
    expect(plugin.load('./other')).toBeUndefined();
  });
});

describe('imageManifestFrom', () => {
  it('keeps the maps of filenames and drops the rest', () => {
    expect(imageManifestFrom({ version: 3, recipe: { a: 'a.webp' }, food: { b: 4 } })).toEqual({
      recipe: { a: 'a.webp' },
    });
  });
});
