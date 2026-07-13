import arabeSummaries from '@/data/summaries/arabe.json';
import francaisSummaries from '@/data/summaries/francais.json';
import islamiqueSummaries from '@/data/summaries/islamique.json';
import socialSummaries from '@/data/summaries/social.json';
import type { Summary } from '@/models/Summary';

import { createSubjectContentLoader } from './createSubjectContentLoader';

export const loadSummaries = createSubjectContentLoader<Summary>({
  francais: francaisSummaries,
  arabe: arabeSummaries,
  islamique: islamiqueSummaries,
  social: socialSummaries,
});
