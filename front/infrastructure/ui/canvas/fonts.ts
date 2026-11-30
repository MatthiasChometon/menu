export const waitForFonts = async (): Promise<void> => {
  // Old browsers have no FontFaceSet, whatever the DOM typings say.
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  if (typeof document === 'undefined' || document.fonts === undefined) return;
  await document.fonts.ready.catch((): undefined => undefined);
};
