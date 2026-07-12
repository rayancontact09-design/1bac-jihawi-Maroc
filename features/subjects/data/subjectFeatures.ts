import type { IconName } from '@/components/ui/Icon';
import { colors } from '@/theme/colors';

export type SubjectFeatureId = 'courses' | 'summaries' | 'devoirs' | 'exams' | 'quiz';

export interface SubjectFeature {
  id: SubjectFeatureId;
  icon: IconName;
  title: string;
  description: string;
  /** Placeholder stat shown as a small badge on the card — no real data yet. */
  badge: string;
  color: string;
}

/**
 * The 5 content types every subject supports. Single source of truth for
 * the feature card grid on the subject detail screen — add a content type
 * here and it appears everywhere without touching any screen.
 */
export const subjectFeatures: SubjectFeature[] = [
  {
    id: 'courses',
    icon: 'book-open',
    title: 'Cours',
    description: 'Toutes les leçons organisées.',
    badge: '24 ressources',
    color: colors.primary,
  },
  {
    id: 'summaries',
    icon: 'file-text',
    title: 'Résumés',
    description: 'Révisions rapides.',
    badge: '18 fiches',
    color: colors.accent,
  },
  {
    id: 'devoirs',
    icon: 'clipboard-list',
    title: 'Devoirs Surveillés',
    description: 'Exercices avec correction.',
    badge: '42 devoirs',
    color: colors.warning,
  },
  {
    id: 'exams',
    icon: 'graduation-cap',
    title: 'Examens Régionaux',
    description: 'Examens des années précédentes.',
    badge: '35 examens',
    color: colors.success,
  },
  {
    id: 'quiz',
    icon: 'target',
    title: 'Quiz',
    description: 'Testez vos connaissances.',
    badge: '120 questions',
    color: colors.primaryLight,
  },
];

export function getSubjectFeatureById(id: SubjectFeatureId): SubjectFeature {
  const feature = subjectFeatures.find((entry) => entry.id === id);
  if (!feature) {
    throw new Error(`Unknown subject feature id: ${id}`);
  }
  return feature;
}
