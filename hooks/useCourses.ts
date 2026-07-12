import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/data/queryKeys';
import type { SubjectId } from '@/models/Subject';
import { CourseService } from '@/services/CourseService';

/** Courses for a given subject. */
export function useCourses(subjectId: SubjectId) {
  return useQuery({
    queryKey: queryKeys.courses(subjectId),
    queryFn: () => CourseService.getBySubject(subjectId),
  });
}
