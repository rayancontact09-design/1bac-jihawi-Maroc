import { loadLessons } from '@/data/loaders/lessonsLoader';
import type { Lesson } from '@/models/Lesson';
import type { SubjectId } from '@/models/Subject';

export const LessonRepository = {
  async getLessons(subjectId: SubjectId): Promise<Lesson[]> {
    return loadLessons(subjectId);
  },
};
