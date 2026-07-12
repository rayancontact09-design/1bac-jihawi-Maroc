import type { SubjectId } from './Subject';

/** Groups content within a subject (e.g. "Grammaire", "Conjugaison"). */
export interface Category {
  id: string;
  subjectId: SubjectId;
  name: string;
  description?: string;
  order?: number;
}
