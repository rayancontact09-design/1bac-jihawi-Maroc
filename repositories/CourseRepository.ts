import { loadCourses } from '@/data/loaders/coursesLoader';
import type { Course } from '@/models/Course';
import type { SubjectId } from '@/models/Subject';

export const CourseRepository = {
  async getBySubject(subjectId: SubjectId): Promise<Course[]> {
    return loadCourses(subjectId);
  },
};
