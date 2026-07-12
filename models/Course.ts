import type { Attachment } from './Attachment';
import type { SubjectId } from './Subject';

export interface Course {
  id: string;
  subjectId: SubjectId;
  categoryId?: string;
  title: string;
  description?: string;
  attachments: Attachment[];
  order?: number;
  createdAt: string;
}
