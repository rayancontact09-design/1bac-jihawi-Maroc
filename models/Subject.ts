import type { IconName } from '@/components/ui/Icon';

export type SubjectId = 'francais' | 'arabe' | 'islamique' | 'social';

/**
 * A top-level subject (Français, العربية, ...). Content types below all
 * key off `subjectId`.
 */
export interface Subject {
  id: SubjectId;
  /**
   * The official display name — always render this verbatim. Never
   * abbreviate, translate, or substitute an alternate label anywhere in
   * the app (Home, Subjects, Subject Detail, navigation, search,
   * favorites, or any future screen).
   */
  label: string;
  description: string;
  /** Short motivational one-liner shown on the Subject Detail hero. */
  tagline: string;
  icon: IconName;
  color: string;
}
