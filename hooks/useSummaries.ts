import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/data/queryKeys';
import type { SubjectId } from '@/models/Subject';
import { SummaryService } from '@/services/SummaryService';

/** Summaries (résumés) for a given subject. */
export function useSummaries(subjectId: SubjectId) {
  return useQuery({
    queryKey: queryKeys.summaries(subjectId),
    queryFn: () => SummaryService.getSummaries(subjectId),
  });
}
