import type { SubjectId } from '@/models/Subject';
import type { Summary } from '@/models/Summary';
import { SummaryRepository } from '@/repositories/SummaryRepository';

export const SummaryService = {
  async getSummaries(subjectId: SubjectId): Promise<Summary[]> {
    return SummaryRepository.getSummaries(subjectId);
  },
};
