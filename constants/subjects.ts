import arabeData from '@/data/subjects/arabe.json';
import francaisData from '@/data/subjects/francais.json';
import islamiqueData from '@/data/subjects/islamique.json';
import socialData from '@/data/subjects/social.json';
import type { Subject, SubjectId } from '@/models/Subject';

export type { Subject, SubjectId } from '@/models/Subject';

/**
 * Static subject registry — sourced from `data/subjects/*.json` (one file
 * per subject, per the CMS folder layout) rather than inline literals, so
 * this is the one place the JSON is composed into the array/lookup shape
 * the rest of the app (and `SubjectRepository`) consumes.
 *
 * `label` is the official name — see the doc comment on `Subject.label`
 * for why it must be rendered exactly as-is everywhere.
 */
export const subjects: Subject[] = [
  francaisData as Subject,
  arabeData as Subject,
  islamiqueData as Subject,
  socialData as Subject,
];

export function getSubjectById(id: SubjectId): Subject {
  const subject = subjects.find((entry) => entry.id === id);
  if (!subject) {
    throw new Error(`Unknown subject id: ${id}`);
  }
  return subject;
}
