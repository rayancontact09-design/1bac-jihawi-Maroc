import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DetailHeader } from '@/components/layout/DetailHeader';
import { Icon } from '@/components/ui/Icon';
import { FadeInView, SlideInView } from '@/components/ui/Motion';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { getCategoryIcon } from '@/constants/categoryIcons';
import type { Subject } from '@/constants/subjects';
import { useCategories } from '@/hooks/useCategories';
import { useLessons } from '@/hooks/useLessons';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

import { PremiumLessonCard } from './components/PremiumLessonCard';
import { PremiumSectionHeader } from './components/PremiumSectionHeader';

export interface FrancaisCoursScreenProps {
  subject: Subject;
}

/**
 * Premium redesign of the Français × Cours screen — the one subject with
 * fully verified curriculum data today. Same data path as every other
 * subject (`useCategories`/`useLessons`), just a richer visual treatment:
 * gradient section badges, individually elevated lesson cards, and
 * staggered entrance animation. Tapping a lesson stays a no-op — no lesson
 * detail screen exists yet.
 */
export function FrancaisCoursScreen({ subject }: FrancaisCoursScreenProps) {
  const insets = useSafeAreaInsets();
  const categoriesQuery = useCategories(subject.id, `${subject.id}-lessons`);
  const lessonsQuery = useLessons(subject.id);

  const categories = categoriesQuery.data ?? [];
  const lessons = lessonsQuery.data ?? [];

  return (
    <Screen>
      <LinearGradient
        colors={[`${subject.color}14`, colors.background]}
        style={styles.headerGlow}
      />

      <FadeInView>
        <DetailHeader />
      </FadeInView>

      <FadeInView delay={60} style={styles.header}>
        <View style={[styles.subjectBadge, { backgroundColor: `${subject.color}1A` }]}>
          <Icon name={subject.icon} size={26} color={subject.color} />
        </View>
        <Text variant="display" style={styles.title}>
          Cours
        </Text>
        <Text variant="subtitle" color={colors.textSecondary}>
          {subject.label} · Programme officiel
        </Text>
      </FadeInView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + spacing[40] }]}
      >
        {categories.map((category, sectionIndex) => {
          const items = lessons
            .filter((lesson) => lesson.categoryId === category.id)
            .sort((a, b) => a.order - b.order);

          if (items.length === 0) {
            return null;
          }

          return (
            <SlideInView key={category.id} delay={sectionIndex * 90} style={styles.section}>
              <PremiumSectionHeader
                sectionLabel={`Section ${sectionIndex + 1}`}
                icon={getCategoryIcon(category.id)}
                name={category.name}
                color={subject.color}
              />

              {items.map((lesson, itemIndex) => (
                <FadeInView key={lesson.id} delay={sectionIndex * 90 + itemIndex * 40}>
                  <PremiumLessonCard
                    title={lesson.title}
                    color={subject.color}
                    onPress={() => {}}
                  />
                </FadeInView>
              ))}
            </SlideInView>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 220,
  },
  header: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[16],
    paddingBottom: spacing[8],
  },
  subjectBadge: {
    width: 52,
    height: 52,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[16],
  },
  title: {
    marginBottom: spacing[4],
  },
  list: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[16],
  },
  section: {
    marginBottom: spacing[8],
  },
});
