import type { SubjectId } from '@/models/Subject';

/**
 * Builds a `(subjectId) => T[]` loader from a static per-subject map.
 *
 * Metro's bundler resolves `require`/`import` statically, so JSON files
 * can't be loaded with a runtime-computed path (e.g. a template string
 * built from `subjectId`). Every content loader must therefore statically
 * import its 4 subject JSON files up front and hand them to this factory
 * — this is the one place that indirection is centralized.
 */
export function createSubjectContentLoader<T>(bySubject: Record<SubjectId, T[]>) {
  return (subjectId: SubjectId): T[] => bySubject[subjectId] ?? [];
}
