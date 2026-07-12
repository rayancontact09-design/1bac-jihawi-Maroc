import arabeQuiz from '@/assets/data/arabe/quiz.json';
import francaisQuiz from '@/assets/data/francais/quiz.json';
import islamiqueQuiz from '@/assets/data/islamique/quiz.json';
import socialQuiz from '@/assets/data/social/quiz.json';
import type { Quiz } from '@/models/Quiz';

import { createSubjectContentLoader } from './createSubjectContentLoader';

export const loadQuiz = createSubjectContentLoader<Quiz>({
  francais: francaisQuiz,
  arabe: arabeQuiz,
  islamique: islamiqueQuiz,
  social: socialQuiz,
});
