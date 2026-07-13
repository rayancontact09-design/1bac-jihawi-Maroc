import type { Quiz } from '@/models/Quiz';
import type { SubjectId } from '@/models/Subject';
import { QuizRepository } from '@/repositories/QuizRepository';

export const QuizService = {
  async getQuiz(subjectId: SubjectId): Promise<Quiz[]> {
    return QuizRepository.getQuiz(subjectId);
  },
};
