import type { MyProfileQuery, MeasurementsInput } from '#gql';

export type Profile = NonNullable<MyProfileQuery['myProfile']>;
export type Targets = Profile['targets'];

export const useProfile = (): {
  profile: Ref<Profile | undefined>;
  isLoading: ComputedRef<boolean>;
  hasAnswered: ComputedRef<boolean>;
  hasFailed: ComputedRef<boolean>;
  refresh: () => Promise<void>;
  save: (input: MeasurementsInput) => Promise<Profile | undefined>;
  /** Nudges the stored daily kcal target — what the weight coach's "adjust my
   *  targets" action calls. Throws when there is no profile to adjust yet. */
  adjustTargets: (deltaKcal: number) => Promise<Profile>;
} => {
  // Not loaded until the browser has mounted: the prerender has no profile and the first client render
  // must say the same, or hydration finds a skeleton where the server wrote the default targets.
  const isMounted = useMountedStaged();
  // Same reasoning as the session: browser-only, so the prerender never calls
  // the API, and one shared request across the components that read it.
  const { data, status, error, refresh } = useAsyncData(
    'my-profile',
    async (): Promise<Profile | undefined> => {
      try {
        return (await GqlMyProfile()).myProfile ?? undefined;
      } catch (failure) {
        // Signed out is "no answers yet"; any other failure must not look like
        // it, or the form would offer to overwrite answers it merely failed to read.
        if (isUnauthenticated(failure)) return undefined;
        throw failure;
      }
    },
    { server: false, dedupe: 'defer' },
  );

  const save = async (input: MeasurementsInput): Promise<Profile | undefined> => {
    const result = await GqlSaveProfile({ input });
    data.value = result.saveProfile;

    return result.saveProfile;
  };

  const adjustTargets = async (deltaKcal: number): Promise<Profile> => {
    const result = await GqlAdjustNutritionTargets({ deltaKcal });
    data.value = result.adjustNutritionTargets;

    return result.adjustNutritionTargets;
  };

  return {
    profile: data,
    isLoading: computed((): boolean => !isMounted.value || status.value === 'pending'),
    hasAnswered: computed((): boolean => data.value !== undefined),
    hasFailed: computed((): boolean => error.value !== undefined),
    refresh: async (): Promise<void> => {
      await refresh();
    },
    save,
    adjustTargets,
  };
};
