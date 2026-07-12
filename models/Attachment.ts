export type AttachmentType = 'pdf' | 'image' | 'video' | 'audio' | 'link';

/** A single downloadable/viewable resource attached to a piece of content. */
export interface Attachment {
  id: string;
  type: AttachmentType;
  title: string;
  url: string;
  sizeInBytes?: number;
}
