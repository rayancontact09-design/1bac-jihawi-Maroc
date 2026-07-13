import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/data/queryKeys';
import type { SubjectId } from '@/models/Subject';
import { CategoryService } from '@/services/CategoryService';

/** Categories within a given subject's section (e.g. "Grammaire" within Lessons). */
export function useCategories(subjectId: SubjectId, sectionId: string) {
  return useQuery({
    queryKey: queryKeys.categories(subjectId, sectionId),
    queryFn: () => CategoryService.getCategories(subjectId, sectionId),
  });
}
