import type { SubjectId } from './Subject';

/**
 * Groups content within a section (e.g. "Grammaire", "Conjugaison" within
 * a subject's Lessons section). Sits between Section and Content in the
 * navigation hierarchy: Subject → Section → Category → Content.
 */
export interface Category {
  id: string;
  subjectId: SubjectId;
  sectionId: string;
  name: string;
  description?: string;
  order?: number;
}
