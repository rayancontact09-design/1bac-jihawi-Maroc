import arabeDevoirs from '@/assets/data/arabe/devoirs.json';
import francaisDevoirs from '@/assets/data/francais/devoirs.json';
import islamiqueDevoirs from '@/assets/data/islamique/devoirs.json';
import socialDevoirs from '@/assets/data/social/devoirs.json';
import type { Exam } from '@/models/Exam';

import { createSubjectContentLoader } from './createSubjectContentLoader';

export const loadDevoirs = createSubjectContentLoader<Exam>({
  francais: francaisDevoirs,
  arabe: arabeDevoirs,
  islamique: islamiqueDevoirs,
  social: socialDevoirs,
});
