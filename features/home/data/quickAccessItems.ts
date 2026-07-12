import type { IconName } from '@/components/ui/Icon';
import { colors } from '@/theme/colors';

export interface QuickAccessItem {
  id: string;
  label: string;
  icon: IconName;
  color: string;
}

/**
 * Shortcut tiles shown in the Home screen's "Quick Access" row. Purely
 * presentational for now — each one opens a placeholder action until the
 * corresponding content section is built. Colors stay within the app's
 * blue family (no unrelated rainbow accents) for a clean, unified palette.
 */
export const quickAccessItems: QuickAccessItem[] = [
  { id: 'courses', label: 'Courses', icon: 'book-open', color: colors.primary },
  { id: 'summaries', label: 'Summaries', icon: 'file-text', color: colors.accent },
  { id: 'devoirs', label: 'Devoirs', icon: 'clipboard-list', color: colors.primaryLight },
  { id: 'exams', label: 'Regional Exams', icon: 'graduation-cap', color: colors.primaryDark },
  { id: 'quiz', label: 'Quiz', icon: 'help-circle', color: colors.primary },
];
