import arabeQuiz from '@/data/quizzes/arabe.json';
import francaisQuiz from '@/data/quizzes/francais.json';
import islamiqueQuiz from '@/data/quizzes/islamique.json';
import socialQuiz from '@/data/quizzes/social.json';
import type { Quiz } from '@/models/Quiz';

import { createSubjectContentLoader } from './createSubjectContentLoader';

export const loadQuiz = createSubjectContentLoader<Quiz>({
  francais: francaisQuiz,
  arabe: arabeQuiz,
  islamique: islamiqueQuiz,
  social: socialQuiz,
});
