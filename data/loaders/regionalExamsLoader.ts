import arabeRegionalExams from '@/data/regional-exams/arabe.json';
import francaisRegionalExams from '@/data/regional-exams/francais.json';
import islamiqueRegionalExams from '@/data/regional-exams/islamique.json';
import socialRegionalExams from '@/data/regional-exams/social.json';
import type { RegionalExam } from '@/models/RegionalExam';

import { createSubjectContentLoader } from './createSubjectContentLoader';

export const loadRegionalExams = createSubjectContentLoader<RegionalExam>({
  francais: francaisRegionalExams,
  arabe: arabeRegionalExams,
  islamique: islamiqueRegionalExams,
  social: socialRegionalExams,
});
