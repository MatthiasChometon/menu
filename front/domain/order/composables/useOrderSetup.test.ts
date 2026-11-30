import { mockNuxtImport } from '@nuxt/test-utils/runtime';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { state, refresh } = vi.hoisted(() => ({
  state: { devices: [] as object[] },
  refresh: vi.fn(),
}));

type DevicesApi = ReturnType<typeof import('./useGroceryDevices').useGroceryDevices>;
type BridgeApi = ReturnType<typeof import('./useExtensionBridge').useExtensionBridge>;

mockNuxtImport('useGroceryDevices', () => (): DevicesApi => ({
  devices: ref(state.devices) as DevicesApi['devices'],
  refresh,
  isPairing: ref(false),
  freshToken: ref(undefined),
  pair: vi.fn(),
  unpair: vi.fn(),
  forgetToken: vi.fn(),
}));

mockNuxtImport('useExtensionBridge', () => (): BridgeApi => ({
  extensionHere: ref(false),
  extensionConfigured: ref(false),
  justPaired: ref(false),
  sendPairing: vi.fn(),
  armCarrefourReturn: vi.fn(),
}));

beforeEach(() => {
  state.devices = [];
  refresh.mockReset();
  refresh.mockResolvedValue(undefined);
  localStorage.clear();
});

describe('useOrderSetup', () => {
  it('asks for the extension first when nothing is paired', () => {
    const { stateOf, extensionReady, ready } = useOrderSetup();

    expect(extensionReady.value).toBe(false);
    expect(stateOf(1, false)).toBe('active');
    expect(ready.value).toBe(false);
  });

  it('turns the shop step green once the reader vouches for it', () => {
    state.devices = [{ id: 'd1', label: 'Chrome' }];
    const { carrefourReady, confirmCarrefour, ready } = useOrderSetup();
    expect(carrefourReady.value).toBe(false);

    confirmCarrefour();

    expect(carrefourReady.value).toBe(true);
    expect(ready.value).toBe(true);
    expect(localStorage.getItem('menu:carrefour-confirmed')).toBe('1');
  });
});
