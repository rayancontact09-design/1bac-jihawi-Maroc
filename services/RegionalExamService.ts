import type { RegionalExam } from '@/models/RegionalExam';
import type { SubjectId } from '@/models/Subject';
import { RegionalExamRepository } from '@/repositories/RegionalExamRepository';

export const RegionalExamService = {
  async getRegionalExams(subjectId: SubjectId): Promise<RegionalExam[]> {
    return RegionalExamRepository.getRegionalExams(subjectId);
  },
};
