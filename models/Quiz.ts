import type { QuizQuestion } from './QuizQuestion';
import type { SubjectId } from './Subject';

export interface Quiz {
  id: string;
  subjectId: SubjectId;
  categoryId?: string;
  title: string;
  description?: string;
  questions: QuizQuestion[];
  createdAt: string;
}
