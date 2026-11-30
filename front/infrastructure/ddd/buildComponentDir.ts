import { join, relative, sep } from 'node:path';
import type { ComponentDir } from './dynamicLayers.type';

const isNameSegment = (segment: string): boolean =>
  !['domain', 'infrastructure', 'layers'].includes(segment);

const capitalise = (segment: string): string => segment.charAt(0).toUpperCase() + segment.slice(1);

// A layer's auto-import prefix is its path in PascalCase, minus the structural
// segments: infrastructure/ui -> Ui, domain/menu -> Menu.
const deriveLayerPrefix = (layerPath: string): string =>
  relative('.', layerPath).split(sep).filter(isNameSegment).map(capitalise).join('');

export const buildComponentDir = (layerPath: string): ComponentDir => ({
  path: join(layerPath, 'components'),
  prefix: deriveLayerPrefix(layerPath),
  pathPrefix: false,
  extensions: ['.vue'],
});
