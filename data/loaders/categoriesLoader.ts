import arabeCategories from '@/data/categories/arabe.json';
import francaisCategories from '@/data/categories/francais.json';
import islamiqueCategories from '@/data/categories/islamique.json';
import socialCategories from '@/data/categories/social.json';
import type { Category } from '@/models/Category';

import { createSubjectContentLoader } from './createSubjectContentLoader';

export const loadCategories = createSubjectContentLoader<Category>({
  francais: francaisCategories as Category[],
  arabe: arabeCategories as Category[],
  islamique: islamiqueCategories as Category[],
  social: socialCategories as Category[],
});
