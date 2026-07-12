import type { IconName } from '@/components/ui/Icon';
import { colors } from '@/theme/colors';

export interface OnboardingSlideData {
  id: string;
  title: string;
  subtitle: string;
  icon: IconName;
  accentIcon: IconName;
  color: string;
}

/**
 * The 3 onboarding slides, French copy per spec. Colors stay within the
 * app's blue family for consistent branding.
 */
export const onboardingSlides: OnboardingSlideData[] = [
  {
    id: 'welcome',
    title: 'Bienvenue sur 1BAC Jihawi Maroc',
    subtitle: 'Prépare efficacement ton examen régional avec une seule application.',
    icon: 'book-open',
    accentIcon: 'graduation-cap',
    color: colors.primary,
  },
  {
    id: 'everything',
    title: 'Tout ce dont tu as besoin',
    subtitle:
      'Cours, résumés, devoirs, examens régionaux et quiz réunis dans une seule application.',
    icon: 'file-text',
    accentIcon: 'clipboard-list',
    color: colors.accent,
  },
  {
    id: 'ready',
    title: 'Prêt à commencer ?',
    subtitle: 'Commence dès maintenant ta préparation.',
    icon: 'sparkles',
    accentIcon: 'star',
    color: colors.primaryLight,
  },
];
