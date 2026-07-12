import type { SubjectId } from '@/models/Subject';
import type { Summary } from '@/models/Summary';
import { SummaryRepository } from '@/repositories/SummaryRepository';

export const SummaryService = {
  async getBySubject(subjectId: SubjectId): Promise<Summary[]> {
    return SummaryRepository.getBySubject(subjectId);
  },
};
