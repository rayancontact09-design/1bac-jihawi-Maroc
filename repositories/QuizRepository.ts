import { loadQuiz } from '@/data/loaders/quizLoader';
import type { Quiz } from '@/models/Quiz';
import type { SubjectId } from '@/models/Subject';

export const QuizRepository = {
  async getBySubject(subjectId: SubjectId): Promise<Quiz[]> {
    return loadQuiz(subjectId);
  },
};
