import type { Quiz } from '@/models/Quiz';
import type { SubjectId } from '@/models/Subject';
import { QuizRepository } from '@/repositories/QuizRepository';

export const QuizService = {
  async getBySubject(subjectId: SubjectId): Promise<Quiz[]> {
    return QuizRepository.getBySubject(subjectId);
  },
};
