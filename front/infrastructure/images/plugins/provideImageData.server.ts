import imageData from 'virtual:image-data';

// Prerender only (the file name keeps it out of the browser bundle): the pages are written with
// just the photographs they show, taken from the whole data read here.
export default defineNuxtPlugin({
  name: 'provide-image-data',
  setup: (): void => {
    provideImageData(imageData);
  },
});
