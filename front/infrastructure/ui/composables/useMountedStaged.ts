import { getCurrentInstance, onMounted, ref, type Ref } from 'vue';

// `useMounted`, one task later. What reads it draws more once the browser is there (the date, the
// session, the profile), and a flag raised inside `onMounted` makes Vue draw all of that in the
// same task as the hydration, microtask after microtask: one long task of the sum. Raised from the
// staged queue it is a task of its own, so the hydration and what follows it each stay short.
export const useMountedStaged = (): Readonly<Ref<boolean>> => {
  const isMounted = ref(false);
  const { stage } = useStagedReveal();

  // A composable also reached from outside a component has nothing to mount: it stays unmounted.
  if (getCurrentInstance() !== null)
    onMounted((): void => {
      stage((): void => {
        isMounted.value = true;
      });
    });

  return isMounted;
};
