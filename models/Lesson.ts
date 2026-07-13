import type { Attachment } from './Attachment';
import type { SubjectId } from './Subject';

/**
 * `categoryId` and `order` are required — every lesson belongs to a
 * category and has a position in it, even before it has real content.
 * `attachments`/`description`/`createdAt` are optional so a taxonomy-only
 * entry (id, title, subjectId, categoryId, order) is valid on its own;
 * they get filled in once real lesson content is authored.
 */
export interface Lesson {
  id: string;
  subjectId: SubjectId;
  categoryId: string;
  title: string;
  order: number;
  description?: string;
  attachments?: Attachment[];
  createdAt?: string;
}
