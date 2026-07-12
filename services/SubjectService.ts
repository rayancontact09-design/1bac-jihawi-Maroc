import type { Subject, SubjectId } from '@/models/Subject';
import { SubjectRepository } from '@/repositories/SubjectRepository';

/**
 * Business-logic layer between hooks and repositories. Thin for now —
 * this is where future cross-cutting concerns (caching, sorting,
 * feature-flagged sources) get added without touching hooks or UI.
 */
export const SubjectService = {
  async getAll(): Promise<Subject[]> {
    return SubjectRepository.getAll();
  },

  async getById(id: SubjectId): Promise<Subject> {
    return SubjectRepository.getById(id);
  },
};
