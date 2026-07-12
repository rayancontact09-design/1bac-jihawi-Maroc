import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/data/queryKeys';
import type { SubjectId } from '@/models/Subject';
import { ExamService } from '@/services/ExamService';

/** Regional Exam papers for a given subject. */
export function useExams(subjectId: SubjectId) {
  return useQuery({
    queryKey: queryKeys.exams(subjectId),
    queryFn: () => ExamService.getExams(subjectId),
  });
}
