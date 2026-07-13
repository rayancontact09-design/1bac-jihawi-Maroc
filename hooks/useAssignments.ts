import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/data/queryKeys';
import type { SubjectId } from '@/models/Subject';
import { AssignmentService } from '@/services/AssignmentService';

/** Assignments (devoirs surveillés) for a given subject. */
export function useAssignments(subjectId: SubjectId) {
  return useQuery({
    queryKey: queryKeys.assignments(subjectId),
    queryFn: () => AssignmentService.getAssignments(subjectId),
  });
}
