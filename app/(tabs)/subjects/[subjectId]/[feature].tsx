import { Redirect, useLocalSearchParams } from 'expo-router';

import { subjects } from '@/constants/subjects';
import { CategoryContentScreen } from '@/features/subjects/CategoryContentScreen';
import { subjectFeatures } from '@/features/subjects/data/subjectFeatures';
import { FrancaisCoursScreen } from '@/features/subjects/FrancaisCoursScreen';
import { routes } from '@/navigation/routes';

export default function SubjectFeatureDetail() {
  const { subjectId, feature } = useLocalSearchParams<{ subjectId: string; feature: string }>();
  const subject = subjects.find((entry) => entry.id === subjectId);
  const featureConfig = subjectFeatures.find((entry) => entry.id === feature);

  if (!subject || !featureConfig) {
    return <Redirect href={routes.subjects} />;
  }

  if (subject.id === 'francais' && featureConfig.id === 'courses') {
    return <FrancaisCoursScreen subject={subject} />;
  }

  return <CategoryContentScreen subject={subject} feature={featureConfig} />;
}
