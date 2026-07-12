import type { SubjectId } from '@/models/Subject';

/**
 * Placeholder resource-count badges shown on the Subjects grid cards.
 * Purely presentational until real content counts exist.
 */
export const subjectResourceCounts: Record<SubjectId, string> = {
  francais: '48 ressources',
  arabe: '52 ressources',
  islamique: '36 ressources',
  social: '41 ressources',
};
