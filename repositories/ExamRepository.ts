import { loadDevoirs } from '@/data/loaders/devoirsLoader';
import { loadExams } from '@/data/loaders/examsLoader';
import type { Exam } from '@/models/Exam';
import type { SubjectId } from '@/models/Subject';

/**
 * Backs both Devoirs and Regional Exams — they share the `Exam` model
 * (distinguished by `kind`) and live in separate JSON files per subject.
 */
export const ExamRepository = {
  async getExams(subjectId: SubjectId): Promise<Exam[]> {
    return loadExams(subjectId);
  },

  async getDevoirs(subjectId: SubjectId): Promise<Exam[]> {
    return loadDevoirs(subjectId);
  },
};
