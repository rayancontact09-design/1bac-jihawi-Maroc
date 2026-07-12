export type { Subject, SubjectId } from '@/constants/subjects';

/** Generic async result wrapper used by services/hooks before real data exists. */
export interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}
