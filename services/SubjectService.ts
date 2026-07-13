import type { Subject, SubjectId } from '@/models/Subject';
import { SubjectRepository } from '@/repositories/SubjectRepository';

/**
 * Business-logic layer between hooks and repositories. Thin for now —
 * this is where future cross-cutting concerns (caching, sorting,
 * feature-flagged sources) get added without touching hooks or UI.
 */
export const SubjectService = {
  async getSubjects(): Promise<Subject[]> {
    return SubjectRepository.getSubjects();
  },

  async getSubjectById(id: SubjectId): Promise<Subject> {
    return SubjectRepository.getSubjectById(id);
  },
};
