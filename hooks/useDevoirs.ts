import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/data/queryKeys';
import type { SubjectId } from '@/models/Subject';
import { ExamService } from '@/services/ExamService';

/** Devoirs (homework assignments) for a given subject. */
export function useDevoirs(subjectId: SubjectId) {
  return useQuery({
    queryKey: queryKeys.devoirs(subjectId),
    queryFn: () => ExamService.getDevoirs(subjectId),
  });
}
