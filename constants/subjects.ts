import type { Subject, SubjectId } from '@/models/Subject';
import { colors } from '@/theme/colors';

export type { Subject, SubjectId } from '@/models/Subject';

/**
 * Static subject registry — the mock data source behind `SubjectRepository`.
 * `id` doubles as the route segment under `app/(tabs)/subjects/`.
 *
 * `label` is the official name — see the doc comment on `Subject.label`
 * for why it must be rendered exactly as-is everywhere.
 */
export const subjects: Subject[] = [
  {
    id: 'francais',
    label: 'Français',
    description: 'Grammaire, littérature et expression écrite',
    tagline: 'Préparez votre examen régional avec confiance.',
    icon: 'book',
    color: colors.subject.francais,
  },
  {
    id: 'arabe',
    label: 'العربية',
    description: 'النحو والصرف والأدب العربي',
    tagline: 'استعد لامتحانك الجهوي بثقة.',
    icon: 'languages',
    color: colors.subject.arabe,
  },
  {
    id: 'islamique',
    label: 'التربية الإسلامية',
    description: 'القرآن الكريم، الحديث والفقه',
    tagline: 'استعد لامتحانك الجهوي بثقة.',
    icon: 'moon',
    color: colors.subject.islamique,
  },
  {
    id: 'social',
    label: 'الاجتماعيات',
    description: 'التاريخ والجغرافيا والتربية على المواطنة',
    tagline: 'استعد لامتحانك الجهوي بثقة.',
    icon: 'globe',
    color: colors.subject.social,
  },
];

export function getSubjectById(id: SubjectId): Subject {
  const subject = subjects.find((entry) => entry.id === id);
  if (!subject) {
    throw new Error(`Unknown subject id: ${id}`);
  }
  return subject;
}
