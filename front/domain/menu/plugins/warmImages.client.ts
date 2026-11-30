// Fills the photograph cache in the background, so a week already looked at is
// still illustrated in a shop with no signal — which is what the offline mode
// exists for.
//
// Deliberately NOT what the removed <link rel="prefetch"> did. Those fired
// during load, competing with the page's own HTML, CSS and script: the reader
// waited behind pictures nobody had asked to see. This starts only once the
// browser is idle, two at a time, and never blocks anything.
import { shouldHoldBack, warm, whenIdle } from '../rules/warm-images';

export default defineNuxtPlugin((): void => {
  if (shouldHoldBack()) return;

  const { reportError } = useErrorReporting();
  const { everyImage, recipeImage, foodImage, refresh } = useImages();
  const { selectedMenu } = useSelectedWeek();

  whenIdle((): void => {
    // Asked again before warming: a photograph uploaded since this build would
    // otherwise be the one picture missing when the signal goes.
    refresh()
      .then((): Promise<void> => {
        const menu = selectedMenu.value;

        // This week's dishes first — they are the ones needed in the aisle. A visit
        // cut short then leaves the useful half cached rather than eight lunches
        // from a week nobody will cook.
        const thisWeek = [
          ...(menu?.recipes ?? []).map((recipe): string | undefined => recipeImage(recipe.id)),
          ...(menu?.shoppingList ?? []).map((line): string | undefined => foodImage(line.food.id)),
        ].filter((url): url is string => url !== undefined);

        const first = [...new Set(thisWeek)];
        const rest = everyImage().filter((url): boolean => !first.includes(url));

        return warm([...first, ...rest]);
      })
      .catch((failure: unknown): void => reportError('menu:warmImages', failure));
  });
});
