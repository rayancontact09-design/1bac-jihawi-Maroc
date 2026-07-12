import type { Attachment } from './Attachment';
import type { SubjectId } from './Subject';

/**
 * `devoir` = a graded homework assignment, `regional` = a past Regional
 * Exam paper. Same shape, distinguished by `kind` so Devoirs and Regional
 * Exams share one model instead of two near-duplicate ones.
 */
export type ExamKind = 'devoir' | 'regional';

export interface Exam {
  id: string;
  subjectId: SubjectId;
  categoryId?: string;
  kind: ExamKind;
  title: string;
  description?: string;
  year?: number;
  durationMinutes?: number;
  attachments: Attachment[];
  createdAt: string;
}
