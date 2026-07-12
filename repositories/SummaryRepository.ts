import { loadSummaries } from '@/data/loaders/summariesLoader';
import type { SubjectId } from '@/models/Subject';
import type { Summary } from '@/models/Summary';

export const SummaryRepository = {
  async getBySubject(subjectId: SubjectId): Promise<Summary[]> {
    return loadSummaries(subjectId);
  },
};
