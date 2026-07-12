import type { Exam } from '@/models/Exam';
import type { SubjectId } from '@/models/Subject';
import { ExamRepository } from '@/repositories/ExamRepository';

export const ExamService = {
  async getExams(subjectId: SubjectId): Promise<Exam[]> {
    return ExamRepository.getExams(subjectId);
  },

  async getDevoirs(subjectId: SubjectId): Promise<Exam[]> {
    return ExamRepository.getDevoirs(subjectId);
  },
};
