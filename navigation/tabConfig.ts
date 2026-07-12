import type { IconName } from '@/components/ui/Icon';

export interface TabConfigItem {
  /** Must match the route file name under app/(tabs)/. */
  name: string;
  label: string;
  icon: IconName;
}

/**
 * Single source of truth for the bottom tab bar. Adding a tab means adding
 * one entry here plus the matching route file — `app/(tabs)/_layout.tsx`
 * renders itself from this list instead of hardcoding each screen.
 */
export const tabConfig: TabConfigItem[] = [
  { name: 'index', label: 'Accueil', icon: 'home' },
  { name: 'subjects', label: 'Matières', icon: 'book-open' },
  { name: 'favorites', label: 'Favoris', icon: 'star' },
  { name: 'settings', label: 'Paramètres', icon: 'settings' },
];
