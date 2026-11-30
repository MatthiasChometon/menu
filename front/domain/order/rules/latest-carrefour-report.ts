import type { GroceryDevice } from '../composables/useGroceryDevices';

// The newest report a paired browser sent about the Carrefour session; devices
// that never reported are ignored.
export const findLatestCarrefourReport = (devices: GroceryDevice[]): GroceryDevice | undefined =>
  [...devices]
    .filter(
      (device): boolean => device.carrefourSignedIn != null && device.carrefourCheckedAt != null,
    )
    .sort(
      (left, right): number =>
        new Date(right.carrefourCheckedAt as string).getTime() -
        new Date(left.carrefourCheckedAt as string).getTime(),
    )[0];
