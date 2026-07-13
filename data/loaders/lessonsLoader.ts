import arabeLessons from '@/data/courses/arabe.json';
import francaisLessons from '@/data/courses/francais.json';
import islamiqueLessons from '@/data/courses/islamique.json';
import socialLessons from '@/data/courses/social.json';
import type { Lesson } from '@/models/Lesson';

import { createSubjectContentLoader } from './createSubjectContentLoader';

export const loadLessons = createSubjectContentLoader<Lesson>({
  francais: francaisLessons as Lesson[],
  arabe: arabeLessons as Lesson[],
  islamique: islamiqueLessons as Lesson[],
  social: socialLessons as Lesson[],
});
