// The pages are written with only the photographs they show (see useImageData); the ones that
// draw their cards after the page is taken over (the home page, say) need every photograph at
// once. Loaded before the take-over, from a chunk of its own that downloads beside the others.
export default defineNuxtPlugin({
  name: 'load-image-data',
  parallel: false,
  setup: async (): Promise<void> => {
    await useImageData().load();
  },
});
