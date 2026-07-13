import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/data/queryKeys';
import { SubjectService } from '@/services/SubjectService';

/** All subjects (Français, Arabe, Éducation Islamique, Sciences Sociales). */
export function useSubjects() {
  return useQuery({
    queryKey: queryKeys.subjects,
    queryFn: () => SubjectService.getSubjects(),
  });
}
