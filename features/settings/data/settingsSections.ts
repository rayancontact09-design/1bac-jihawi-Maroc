import type { IconName } from '@/components/ui/Icon';
import { routes } from '@/navigation/routes';

export interface SettingsItem {
  id: string;
  icon: IconName;
  label: string;
  /** Present only for items that have a real destination (e.g. Design Showcase). */
  route?: string;
}

export interface SettingsSectionData {
  title: string;
  items: SettingsItem[];
}

/**
 * Data-driven settings list. Items without a `route` fall back to a
 * placeholder action — add a `route` once a section has a real screen.
 */
export const settingsSections: SettingsSectionData[] = [
  {
    title: 'Preferences',
    items: [
      { id: 'appearance', icon: 'moon', label: 'Appearance' },
      { id: 'notifications', icon: 'bell', label: 'Notifications' },
    ],
  },
  {
    title: 'About & Support',
    items: [
      { id: 'about', icon: 'info', label: 'About' },
      { id: 'privacy-policy', icon: 'file-text', label: 'Privacy Policy' },
      { id: 'rate-app', icon: 'star', label: 'Rate App' },
      { id: 'share-app', icon: 'share', label: 'Share App' },
      { id: 'contact-us', icon: 'mail', label: 'Contact Us' },
      {
        id: 'design-showcase',
        icon: 'sparkles',
        label: 'Design Showcase',
        route: routes.designShowcase,
      },
    ],
  },
];
