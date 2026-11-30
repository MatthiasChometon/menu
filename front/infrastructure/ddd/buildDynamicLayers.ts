import { globSync } from 'node:fs';
import { buildComponentDir } from './buildComponentDir';
import { LAYER_CONFIG_GLOBS } from './constants';
import { discoverLayerStyles } from './discoverLayerStyles';
import { discoverLayers } from './discoverLayers';
import { discoverLayerTranslations } from './discoverLayerTranslations';
import type { DynamicLayers } from './dynamicLayers.type';

const prependParentDir = (glob: string): string => `../${glob}`;

// Every vertical slice (domain/* and infrastructure/*) is a real Nuxt layer,
// discovered by its own nuxt.config.ts. This derives the root config's layer
// wiring from the filesystem so adding a slice needs no manual edit.
export const buildDynamicLayers = (): DynamicLayers => {
  const layerList = discoverLayers();
  return {
    layerList,
    layerConfigTsGlobList: LAYER_CONFIG_GLOBS.map(prependParentDir),
    cssList: discoverLayerStyles(),
    typesDirList: globSync(['domain/**/types', 'infrastructure/**/types']),
    componentsList: layerList.map(buildComponentDir),
    translationFileList: discoverLayerTranslations,
  };
};
