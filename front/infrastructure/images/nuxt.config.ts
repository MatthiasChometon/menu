import { imageDataAtBuild, imagesBase } from './imageDataAtBuild';

const { localImages } = await imageDataAtBuild();
const isLocalised = Object.keys(localImages).length > 0;

export default defineNuxtConfig({
  // Photographs still on the host (offline build, or added since): connecting early saves the DNS,
  // TCP and TLS round trips in front of the first one. Not needed once the site serves its own.
  app: { head: { link: isLocalised ? [] : [{ rel: 'preconnect', href: imagesBase }] } },
  // The manifest and the photograph sizes are not config: see imageDataPlugin.ts.
  runtimeConfig: { public: { imagesBase } },
});
