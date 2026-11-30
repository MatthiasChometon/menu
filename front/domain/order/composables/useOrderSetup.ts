import { SETUP_STORAGE, SETUP_TIMING } from '../constants';
import { findLatestCarrefourReport } from '../rules/latest-carrefour-report';
import {
  findActiveSetupStep,
  resolveSetupStepState,
  type SetupStepState,
} from '../rules/setup-step';
import type { GroceryDevice } from './useGroceryDevices';

// The state and the behaviour of the screen that turns "auto basket" on. Pairing
// is plumbing — it happens on its own the moment the extension is seen, with no
// button and no token ever shown.
export const useOrderSetup = (): {
  devices: Ref<GroceryDevice[]>;
  extensionHere: Ref<boolean>;
  justPaired: Ref<boolean>;
  devicesFailed: Ref<boolean>;
  pairingFailed: Ref<boolean>;
  extensionReady: ComputedRef<boolean>;
  carrefourReady: ComputedRef<boolean>;
  carrefourCheckedAt: ComputedRef<string | undefined>;
  ready: ComputedRef<boolean>;
  stateOf: (step: number, done: boolean) => SetupStepState;
  unpair: (deviceId: string) => Promise<void>;
  retry: () => Promise<void>;
  loadDevicesOrSay: () => Promise<void>;
  openCarrefour: () => void;
  confirmCarrefour: () => void;
} => {
  const { reportError } = useErrorReporting();
  const { extensionHere, justPaired, sendPairing, armCarrefourReturn } = useExtensionBridge();
  const { devices, freshToken, refresh, pair, unpair } = useGroceryDevices();
  const config = useRuntimeConfig();
  const { t, locale } = useNuxtApp().$i18n;
  const route = useRoute();
  const router = useRouter();
  const toast = useToast();

  const endpoint = computed((): string => `${config.public.apiBase}/graphql`);

  // Step one is done when the *account* holds a paired browser — the extension's
  // own stored token can outlive the device it named (removed, or from another
  // account), and only a live device on the account can actually fill a basket.
  // So this reads the account, not the extension's word for it.
  const devicesLoaded = ref(false);
  const { hasFailed: devicesFailed, run: runDevices } = useAttempt();
  const { hasFailed: pairingFailed, run: runPairing } = useAttempt();
  const extensionReady = computed((): boolean => devices.value.length > 0);

  // Step two's signal, read from the newest report a paired browser sent.
  const latestReport = computed((): GroceryDevice | undefined =>
    findLatestCarrefourReport(devices.value),
  );

  const confirmedHere = ref(false);
  const confirmCarrefour = (): void => {
    confirmedHere.value = true;
    try {
      localStorage.setItem(SETUP_STORAGE.carrefourConfirmedKey, '1');
    } catch {
      // A private window with storage blocked: the tick just will not persist.
    }
  };
  // A real observation from the extension wins over the manual confirmation, up or
  // down: the confirmation only fills the gap before the shop has been seen at all.
  const carrefourReady = computed((): boolean => {
    const report = latestReport.value;
    if (report !== undefined) {
      return report.carrefourSignedIn === true;
    }

    return confirmedHere.value;
  });

  // When the extension sees the shop signed out, a stale manual tick must not hold
  // it green — drop it, and if the session had been good, say it expired so the
  // reader knows to sign in again. There is no background polling: the shop is only
  // read while a Carrefour tab is open (its cookies travel nowhere else), and a
  // fill opens one, so an expiry surfaces the next time it matters.
  watch(
    (): boolean | null | undefined => latestReport.value?.carrefourSignedIn,
    (now, before): void => {
      if (now !== false) {
        return;
      }

      if (confirmedHere.value) {
        confirmedHere.value = false;
        try {
          localStorage.removeItem(SETUP_STORAGE.carrefourConfirmedKey);
        } catch {
          // Storage unavailable: the in-memory flag is already cleared.
        }
      }
      if (before === true) {
        toast.add({
          title: t('order.carrefour.expired'),
          icon: 'i-lucide-triangle-alert',
          color: 'warning',
        });
      }
    },
  );
  const carrefourCheckedAt = computed((): string | undefined =>
    latestReport.value?.carrefourCheckedAt == null
      ? undefined
      : new Date(latestReport.value.carrefourCheckedAt as string).toLocaleTimeString(locale.value, {
          hour: '2-digit',
          minute: '2-digit',
        }),
  );

  const ready = computed((): boolean => extensionReady.value && carrefourReady.value);

  const activeStep = computed((): number =>
    findActiveSetupStep(extensionReady.value, carrefourReady.value),
  );
  const stateOf = (step: number, done: boolean): SetupStepState =>
    resolveSetupStepState(activeStep.value, step, done);

  // Pair silently: create a device, hand its token to the extension through the
  // page. Never shows the token — the extension stores it and reports back.
  const pairingSent = ref(false);
  const configure = async (): Promise<void> => {
    if (pairingSent.value) return;
    pairingSent.value = true;
    await runPairing(async (): Promise<void> => {
      await pair(t('order.device.defaultLabel'));
      if (freshToken.value !== undefined) sendPairing(endpoint.value, freshToken.value);
    });
  };
  // Once the account has a paired browser, everything is in order — and the guard
  // resets, so a later removal can be paired afresh. While it has none and the
  // extension is here to receive a token, pair it: this covers a first install and
  // an extension left holding a token for a device that no longer exists.
  watch(
    [extensionHere, (): number => devices.value.length, devicesLoaded],
    async ([here, count, loaded]): Promise<void> => {
      if (count > 0) {
        pairingSent.value = false;
        return;
      }
      if (here && loaded) {
        await configure();
      }
    },
    { immediate: true },
  );
  // A manual way out if the silent handshake was missed, kept quiet.
  const retry = async (): Promise<void> => {
    pairingSent.value = false;
    await configure();
  };

  // Before sending the reader to Carrefour, ask the extension to carry them back
  // here once signed in — the Carrefour tab returns to this page with ?connected.
  const openCarrefour = (): void => {
    armCarrefourReturn(`${window.location.origin}${window.location.pathname}?connected=1`);
  };

  let stopRefreshing: (() => void) | undefined;

  // The pairing watch may only decide the account has no browser once a list has
  // really come back: a failed read says nothing, and pairing on it would add a
  // stray device for every hiccup. Each later success clears the failure.
  const loadDevices = async (): Promise<void> => {
    await refresh();
    devicesLoaded.value = true;
  };

  const loadDevicesOrSay = (): Promise<void> => runDevices(loadDevices);

  onMounted(async (): Promise<void> => {
    try {
      confirmedHere.value = localStorage.getItem(SETUP_STORAGE.carrefourConfirmedKey) === '1';
    } catch {
      // Storage unavailable: fall back to the extension's report alone.
    }

    // Wait for the first device list before letting the pairing watch decide it is
    // empty — otherwise it would pair on the blank moment before the list arrives.
    await loadDevicesOrSay();
    stopRefreshing = pollWithJitter(
      loadDevicesOrSay,
      SETUP_TIMING.refreshMs,
      (error: unknown): void => reportError('order:setup-refresh', error),
    );

    // Carried back from Carrefour after signing in: confirm it, and drop the flag
    // from the URL so a reload does not repeat the message.
    if (route.query.connected === '1') {
      toast.add({
        title: t('order.setup.connected'),
        icon: 'i-lucide-party-popper',
        color: 'success',
      });
      await router.replace({ query: {} });
    }
  });

  onScopeDispose((): void => {
    stopRefreshing?.();
  });

  return {
    devices,
    extensionHere,
    justPaired,
    devicesFailed,
    pairingFailed,
    extensionReady,
    carrefourReady,
    carrefourCheckedAt,
    ready,
    stateOf,
    unpair,
    retry,
    loadDevicesOrSay,
    openCarrefour,
    confirmCarrefour,
  };
};
