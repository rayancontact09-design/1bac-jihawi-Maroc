import type { Attachment } from './Attachment';
import type { SubjectId } from './Subject';

export interface Summary {
  id: string;
  subjectId: SubjectId;
  categoryId?: string;
  title: string;
  description?: string;
  attachments: Attachment[];
  createdAt: string;
}
