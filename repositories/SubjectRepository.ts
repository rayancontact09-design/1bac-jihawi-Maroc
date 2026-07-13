import { getSubjectById, subjects } from '@/constants/subjects';
import type { Subject, SubjectId } from '@/models/Subject';

/**
 * Data-access boundary for Subjects. Methods are `async` even though the
 * mock source is synchronous, so a future swap to a real API only touches
 * this file — services/hooks/UI keep calling the same `Promise`-returning
 * methods.
 */
export const SubjectRepository = {
  async getSubjects(): Promise<Subject[]> {
    return subjects;
  },

  async getSubjectById(id: SubjectId): Promise<Subject> {
    return getSubjectById(id);
  },
};
