import type { SubjectId } from '@/models/Subject';

/**
 * Centralized React Query key factory. Prevents typo'd/inconsistent keys
 * across hooks and gives one place to invalidate a whole content type.
 */
export const queryKeys = {
  subjects: ['subjects'] as const,
  courses: (subjectId: SubjectId) => ['courses', subjectId] as const,
  summaries: (subjectId: SubjectId) => ['summaries', subjectId] as const,
  devoirs: (subjectId: SubjectId) => ['devoirs', subjectId] as const,
  exams: (subjectId: SubjectId) => ['exams', subjectId] as const,
  quiz: (subjectId: SubjectId) => ['quiz', subjectId] as const,
};
