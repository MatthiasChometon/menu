// The pages are written with only the photographs they show (see useImageData); the ones that
// draw their cards after the take-over (the home page, say) need every photograph. Loaded from a
// chunk of its own that downloads beside the others, and NOT waited for: holding the take-over
// back lets the account's own queries answer first, so the page hydrates against a state the
// prerender never had (a mismatch, and the week never loads). Until the chunk lands the page
// reads the photographs it came with, then the whole data (the state is reactive).
export default defineNuxtPlugin((): void => {
  useImageData()
    .load()
    .catch((): undefined => undefined);
});
