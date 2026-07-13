import type { SubjectId } from '@/models/Subject';

/**
 * Centralized React Query key factory. Prevents typo'd/inconsistent keys
 * across hooks and gives one place to invalidate a whole content type.
 * Mirrors the navigation hierarchy: Subject → Section → Category → Content.
 */
export const queryKeys = {
  subjects: ['subjects'] as const,
  sections: (subjectId: SubjectId) => ['sections', subjectId] as const,
  categories: (subjectId: SubjectId, sectionId: string) =>
    ['categories', subjectId, sectionId] as const,
  lessons: (subjectId: SubjectId) => ['lessons', subjectId] as const,
  summaries: (subjectId: SubjectId) => ['summaries', subjectId] as const,
  assignments: (subjectId: SubjectId) => ['assignments', subjectId] as const,
  regionalExams: (subjectId: SubjectId) => ['regionalExams', subjectId] as const,
  quiz: (subjectId: SubjectId) => ['quiz', subjectId] as const,
  favorites: ['favorites'] as const,
};
