import arabeAssignments from '@/data/assignments/arabe.json';
import francaisAssignments from '@/data/assignments/francais.json';
import islamiqueAssignments from '@/data/assignments/islamique.json';
import socialAssignments from '@/data/assignments/social.json';
import type { Assignment } from '@/models/Assignment';

import { createSubjectContentLoader } from './createSubjectContentLoader';

export const loadAssignments = createSubjectContentLoader<Assignment>({
  francais: francaisAssignments,
  arabe: arabeAssignments,
  islamique: islamiqueAssignments,
  social: socialAssignments,
});
