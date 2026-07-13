import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/data/queryKeys';
import type { SubjectId } from '@/models/Subject';
import { SectionService } from '@/services/SectionService';

/** The 5 content-type sections (Cours, Résumés, ...) for a given subject. */
export function useSections(subjectId: SubjectId) {
  return useQuery({
    queryKey: queryKeys.sections(subjectId),
    queryFn: () => SectionService.getSections(subjectId),
  });
}
