import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/data/queryKeys';
import type { SubjectId } from '@/models/Subject';
import { LessonService } from '@/services/LessonService';

/** Lessons (cours) for a given subject. */
export function useLessons(subjectId: SubjectId) {
  return useQuery({
    queryKey: queryKeys.lessons(subjectId),
    queryFn: () => LessonService.getLessons(subjectId),
  });
}
