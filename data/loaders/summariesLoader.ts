import arabeSummaries from '@/assets/data/arabe/summaries.json';
import francaisSummaries from '@/assets/data/francais/summaries.json';
import islamiqueSummaries from '@/assets/data/islamique/summaries.json';
import socialSummaries from '@/assets/data/social/summaries.json';
import type { Summary } from '@/models/Summary';

import { createSubjectContentLoader } from './createSubjectContentLoader';

export const loadSummaries = createSubjectContentLoader<Summary>({
  francais: francaisSummaries,
  arabe: arabeSummaries,
  islamique: islamiqueSummaries,
  social: socialSummaries,
});
