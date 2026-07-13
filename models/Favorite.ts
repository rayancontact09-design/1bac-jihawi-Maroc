import type { SubjectId } from './Subject';

/** Which content model a favorite points at. */
export type FavoriteContentType = 'lesson' | 'summary' | 'assignment' | 'regionalExam' | 'quiz';

/**
 * A user's saved reference to a piece of content. Unlike the other
 * models, favorites are per-device user state, not authored content —
 * see `FavoriteRepository`, which is backed by AsyncStorage instead of
 * bundled JSON.
 */
export interface Favorite {
  id: string;
  subjectId: SubjectId;
  contentType: FavoriteContentType;
  contentId: string;
  createdAt: string;
}
