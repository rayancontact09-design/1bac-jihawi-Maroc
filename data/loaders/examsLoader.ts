import arabeExams from '@/assets/data/arabe/exams.json';
import francaisExams from '@/assets/data/francais/exams.json';
import islamiqueExams from '@/assets/data/islamique/exams.json';
import socialExams from '@/assets/data/social/exams.json';
import type { Exam } from '@/models/Exam';

import { createSubjectContentLoader } from './createSubjectContentLoader';

export const loadExams = createSubjectContentLoader<Exam>({
  francais: francaisExams,
  arabe: arabeExams,
  islamique: islamiqueExams,
  social: socialExams,
});
