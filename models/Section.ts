import type { IconName } from '@/components/ui/Icon';

import type { SubjectId } from './Subject';

/** The 5 content types every subject supports. */
export type SectionType = 'lessons' | 'summaries' | 'assignments' | 'regionalExams' | 'quizzes';

/**
 * A content-type section within a subject (Cours, Résumés, Devoirs
 * Surveillés, Examens Régionaux, Quiz). Sits between Subject and Category
 * in the navigation hierarchy: Subject → Section → Category → Content.
 */
export interface Section {
  id: string;
  subjectId: SubjectId;
  type: SectionType;
  label: string;
  icon: IconName;
  color: string;
}
