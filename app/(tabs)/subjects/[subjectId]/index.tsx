import { Redirect, useLocalSearchParams } from 'expo-router';

import { subjects } from '@/constants/subjects';
import { SubjectDetailScreen } from '@/features/subjects/SubjectDetailScreen';
import { routes } from '@/navigation/routes';

export default function SubjectDetail() {
  const { subjectId } = useLocalSearchParams<{ subjectId: string }>();
  const subject = subjects.find((entry) => entry.id === subjectId);

  if (!subject) {
    return <Redirect href={routes.subjects} />;
  }

  return <SubjectDetailScreen subject={subject} />;
}
