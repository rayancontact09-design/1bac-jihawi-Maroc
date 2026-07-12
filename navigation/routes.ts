import type { SubjectId } from '@/constants/subjects';
import type { SubjectFeatureId } from '@/features/subjects/data/subjectFeatures';

/**
 * Centralized route paths. Screens should import from here instead of
 * writing raw path strings, so a route can be renamed/moved in one place.
 */
export const routes = {
  onboarding: '/onboarding' as const,
  home: '/(tabs)' as const,
  subjects: '/(tabs)/subjects' as const,
  subject: (id: SubjectId) => `/(tabs)/subjects/${id}` as const,
  subjectFeature: (subjectId: SubjectId, featureId: SubjectFeatureId) =>
    `/(tabs)/subjects/${subjectId}/${featureId}` as const,
  favorites: '/(tabs)/favorites' as const,
  settings: '/(tabs)/settings' as const,
  designShowcase: '/design-showcase' as const,
};
