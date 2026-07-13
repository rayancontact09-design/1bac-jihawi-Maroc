import type { IconName } from '@/components/ui/Icon';
import type { Section, SectionType } from '@/models/Section';
import type { SubjectId } from '@/models/Subject';
import { colors } from '@/theme/colors';

/**
 * The 5 sections are identical in kind across every subject — only their
 * `id` (derived from `subjectId`) differs. This is structural navigation
 * config, not swappable content, so it's a static definition rather than
 * a per-subject JSON file (unlike lessons/summaries/assignments/etc).
 */
const SECTION_DEFINITIONS: { type: SectionType; label: string; icon: IconName; color: string }[] = [
  { type: 'lessons', label: 'Cours', icon: 'book-open', color: colors.primary },
  { type: 'summaries', label: 'Résumés', icon: 'file-text', color: colors.accent },
  {
    type: 'assignments',
    label: 'Devoirs Surveillés',
    icon: 'clipboard-list',
    color: colors.warning,
  },
  {
    type: 'regionalExams',
    label: 'Examens Régionaux',
    icon: 'graduation-cap',
    color: colors.success,
  },
  { type: 'quizzes', label: 'Quiz', icon: 'target', color: colors.primaryLight },
];

export const SectionRepository = {
  async getSections(subjectId: SubjectId): Promise<Section[]> {
    return SECTION_DEFINITIONS.map((definition) => ({
      id: `${subjectId}-${definition.type}`,
      subjectId,
      ...definition,
    }));
  },
};
