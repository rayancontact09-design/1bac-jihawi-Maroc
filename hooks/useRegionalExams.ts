import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/data/queryKeys';
import type { SubjectId } from '@/models/Subject';
import { RegionalExamService } from '@/services/RegionalExamService';

/** Regional Exam papers for a given subject. */
export function useRegionalExams(subjectId: SubjectId) {
  return useQuery({
    queryKey: queryKeys.regionalExams(subjectId),
    queryFn: () => RegionalExamService.getRegionalExams(subjectId),
  });
}
