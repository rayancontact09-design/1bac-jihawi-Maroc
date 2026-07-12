import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/data/queryKeys';
import type { SubjectId } from '@/models/Subject';
import { QuizService } from '@/services/QuizService';

/** Quizzes for a given subject. */
export function useQuiz(subjectId: SubjectId) {
  return useQuery({
    queryKey: queryKeys.quiz(subjectId),
    queryFn: () => QuizService.getBySubject(subjectId),
  });
}
