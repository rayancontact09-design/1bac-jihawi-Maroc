import { loadAssignments } from '@/data/loaders/assignmentsLoader';
import type { Assignment } from '@/models/Assignment';
import type { SubjectId } from '@/models/Subject';

export const AssignmentRepository = {
  async getAssignments(subjectId: SubjectId): Promise<Assignment[]> {
    return loadAssignments(subjectId);
  },
};
