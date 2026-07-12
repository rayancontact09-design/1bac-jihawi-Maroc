import { getItem, setItem, StorageKey } from '@/storage/asyncStorage';

/**
 * Single source of truth for "has this device completed onboarding?" —
 * both the splash screen (deciding where to route on launch) and the
 * onboarding screen (marking itself done) go through this instead of
 * touching `StorageKey.hasOnboarded` directly, so the storage key and its
 * meaning only live in one place.
 */
export const OnboardingService = {
  async hasCompletedOnboarding(): Promise<boolean> {
    const completed = await getItem<boolean>(StorageKey.hasOnboarded);
    return completed === true;
  },

  async completeOnboarding(): Promise<void> {
    await setItem(StorageKey.hasOnboarded, true);
  },
};
