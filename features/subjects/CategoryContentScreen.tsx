import { ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DetailHeader } from '@/components/layout/DetailHeader';
import { FadeInView, SlideInView } from '@/components/ui/Motion';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { getCategoryIcon } from '@/constants/categoryIcons';
import type { Subject } from '@/constants/subjects';
import { useAssignments } from '@/hooks/useAssignments';
import { useCategories } from '@/hooks/useCategories';
import { useLessons } from '@/hooks/useLessons';
import { useQuiz } from '@/hooks/useQuiz';
import { useRegionalExams } from '@/hooks/useRegionalExams';
import { useSummaries } from '@/hooks/useSummaries';
import type { SectionType } from '@/models/Section';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

import { CategorySection } from './components/CategorySection';
import type { SubjectFeature, SubjectFeatureId } from './data/subjectFeatures';
import { FeaturePlaceholderScreen } from './FeaturePlaceholderScreen';

export interface CategoryContentScreenProps {
  subject: Subject;
  feature: SubjectFeature;
}

const sectionTypeByFeature: Record<SubjectFeatureId, SectionType> = {
  courses: 'lessons',
  summaries: 'summaries',
  devoirs: 'assignments',
  exams: 'regionalExams',
  quiz: 'quizzes',
};

/**
 * Content list for one subject × feature, grouped by category — the real
 * screen behind `Cours`, `Résumés`, `Devoirs Surveillés`, `Examens
 * Régionaux` and `Quiz`. Only `lessons` currently has verified curriculum
 * data; the other four content types render `FeaturePlaceholderScreen`
 * until their JSON is populated, since a category list with zero items in
 * every section isn't a useful screen.
 *
 * All five content-type hooks are called unconditionally (not just the one
 * matching `feature`) to keep hook order stable across renders — each is a
 * cheap, independently-cached React Query read.
 */
export function CategoryContentScreen({ subject, feature }: CategoryContentScreenProps) {
  const insets = useSafeAreaInsets();
  const sectionType = sectionTypeByFeature[feature.id];
  const sectionId = `${subject.id}-${sectionType}`;

  const categoriesQuery = useCategories(subject.id, sectionId);
  const lessonsQuery = useLessons(subject.id);
  const summariesQuery = useSummaries(subject.id);
  const assignmentsQuery = useAssignments(subject.id);
  const regionalExamsQuery = useRegionalExams(subject.id);
  const quizQuery = useQuiz(subject.id);

  const contentQueryByFeature: Record<
    SubjectFeatureId,
    { data?: { id: string; categoryId?: string; title: string }[] }
  > = {
    courses: lessonsQuery,
    summaries: summariesQuery,
    devoirs: assignmentsQuery,
    exams: regionalExamsQuery,
    quiz: quizQuery,
  };

  const categories = categoriesQuery.data ?? [];
  const content = contentQueryByFeature[feature.id].data ?? [];

  if (categories.length === 0 || content.length === 0) {
    return <FeaturePlaceholderScreen subject={subject} feature={feature} />;
  }

  return (
    <Screen>
      <FadeInView>
        <DetailHeader />
      </FadeInView>

      <FadeInView style={styles.header}>
        <Text variant="h2">{feature.title}</Text>
        <Text variant="subtitle" color={colors.textSecondary}>
          {subject.label}
        </Text>
      </FadeInView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + spacing[40] }]}
      >
        {categories.map((category, index) => {
          const items = content
            .filter((item) => item.categoryId === category.id)
            .map((item) => ({ id: item.id, title: item.title }));

          if (items.length === 0) {
            return null;
          }

          return (
            <SlideInView key={category.id} delay={index * 60}>
              <CategorySection
                icon={getCategoryIcon(category.id)}
                name={category.name}
                color={feature.color}
                items={items}
                onPressItem={() => {}}
              />
            </SlideInView>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[16],
    paddingBottom: spacing[8],
    gap: spacing[4],
  },
  list: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[8],
  },
});
