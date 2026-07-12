import type { Course } from '@/models/Course';
import type { SubjectId } from '@/models/Subject';
import { CourseRepository } from '@/repositories/CourseRepository';

export const CourseService = {
  async getBySubject(subjectId: SubjectId): Promise<Course[]> {
    return CourseRepository.getBySubject(subjectId);
  },
};
