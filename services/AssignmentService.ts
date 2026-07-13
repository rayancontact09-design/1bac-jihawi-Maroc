import type { Assignment } from '@/models/Assignment';
import type { SubjectId } from '@/models/Subject';
import { AssignmentRepository } from '@/repositories/AssignmentRepository';

export const AssignmentService = {
  async getAssignments(subjectId: SubjectId): Promise<Assignment[]> {
    return AssignmentRepository.getAssignments(subjectId);
  },
};
