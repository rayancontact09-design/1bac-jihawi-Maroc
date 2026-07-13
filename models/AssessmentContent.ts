import type { Attachment } from './Attachment';
import type { SubjectId } from './Subject';

/**
 * Shared shape behind `Assignment` and `RegionalExam` — both are a graded
 * paper with the same fields, just a different section in the app. Not
 * exported as a top-level model itself; it exists only so the two real
 * models don't duplicate the same field list.
 */
export interface AssessmentContent {
  id: string;
  subjectId: SubjectId;
  categoryId?: string;
  title: string;
  description?: string;
  year?: number;
  durationMinutes?: number;
  attachments: Attachment[];
  createdAt: string;
}
