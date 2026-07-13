import type { Lesson } from '@/models/Lesson';
import type { SubjectId } from '@/models/Subject';
import { LessonRepository } from '@/repositories/LessonRepository';

export const LessonService = {
  async getLessons(subjectId: SubjectId): Promise<Lesson[]> {
    return LessonRepository.getLessons(subjectId);
  },
};
