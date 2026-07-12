import arabeCourses from '@/assets/data/arabe/courses.json';
import francaisCourses from '@/assets/data/francais/courses.json';
import islamiqueCourses from '@/assets/data/islamique/courses.json';
import socialCourses from '@/assets/data/social/courses.json';
import type { Course } from '@/models/Course';

import { createSubjectContentLoader } from './createSubjectContentLoader';

export const loadCourses = createSubjectContentLoader<Course>({
  francais: francaisCourses,
  arabe: arabeCourses,
  islamique: islamiqueCourses,
  social: socialCourses,
});
