import { loadRegionalExams } from '@/data/loaders/regionalExamsLoader';
import type { RegionalExam } from '@/models/RegionalExam';
import type { SubjectId } from '@/models/Subject';

export const RegionalExamRepository = {
  async getRegionalExams(subjectId: SubjectId): Promise<RegionalExam[]> {
    return loadRegionalExams(subjectId);
  },
};
