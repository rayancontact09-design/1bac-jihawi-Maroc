import { Redirect, useLocalSearchParams } from 'expo-router';

import { subjects } from '@/constants/subjects';
import { subjectFeatures } from '@/features/subjects/data/subjectFeatures';
import { FeaturePlaceholderScreen } from '@/features/subjects/FeaturePlaceholderScreen';
import { routes } from '@/navigation/routes';

export default function SubjectFeatureDetail() {
  const { subjectId, feature } = useLocalSearchParams<{ subjectId: string; feature: string }>();
  const subject = subjects.find((entry) => entry.id === subjectId);
  const featureConfig = subjectFeatures.find((entry) => entry.id === feature);

  if (!subject || !featureConfig) {
    return <Redirect href={routes.subjects} />;
  }

  return <FeaturePlaceholderScreen subject={subject} feature={featureConfig} />;
}
