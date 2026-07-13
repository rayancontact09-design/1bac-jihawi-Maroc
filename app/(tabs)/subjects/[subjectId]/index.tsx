import { Redirect, useLocalSearchParams } from 'expo-router';

import { subjects } from '@/constants/subjects';
import { ArabicCoursScreen } from '@/features/subjects/ArabicCoursScreen';
import { FrancaisCoursScreen } from '@/features/subjects/FrancaisCoursScreen';
import { SocialCoursScreen } from '@/features/subjects/SocialCoursScreen';
import { SubjectDetailScreen } from '@/features/subjects/SubjectDetailScreen';
import { routes } from '@/navigation/routes';

export default function SubjectDetail() {
  const { subjectId } = useLocalSearchParams<{ subjectId: string }>();
  const subject = subjects.find((entry) => entry.id === subjectId);

  if (!subject) {
    return <Redirect href={routes.subjects} />;
  }

  /**
   * Français, Arabic and Social Studies skip the Cours/Résumés/Devoirs/...
   * feature-card grid entirely: all three have verified curriculum data,
   * so tapping the subject goes straight to Categories → Lessons instead
   * of an intermediate "Cours" step. Other subjects still land on the
   * feature grid until their data is verified.
   */
  if (subject.id === 'francais') {
    return <FrancaisCoursScreen subject={subject} />;
  }

  if (subject.id === 'arabe') {
    return <ArabicCoursScreen subject={subject} />;
  }

  if (subject.id === 'social') {
    return <SocialCoursScreen subject={subject} />;
  }

  return <SubjectDetailScreen subject={subject} />;
}
