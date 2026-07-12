import { router } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { Header } from '@/components/layout/Header';
import { FadeInView } from '@/components/ui/Motion';
import { Screen } from '@/components/ui/Screen';
import { subjects } from '@/constants/subjects';
import { routes } from '@/navigation/routes';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

import { SubjectGridCard } from './components/SubjectGridCard';
import { subjectResourceCounts } from './data/subjectResourceCounts';

/** Subjects tab landing screen: a grid of premium, tinted subject cards. */
export function SubjectsScreen() {
  return (
    <Screen>
      <Header title="Subjects" subtitle="Select a subject to start exploring" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.grid}>
        {subjects.map((subject, index) => (
          <FadeInView key={subject.id} delay={index * 60} style={styles.cardWrapper}>
            <SubjectGridCard
              icon={subject.icon}
              title={subject.label}
              badge={subjectResourceCounts[subject.id]}
              color={colors.homeSubject[subject.id]}
              onPress={() => router.push(routes.subject(subject.id))}
            />
          </FadeInView>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[16],
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[32],
  },
  cardWrapper: {
    flexBasis: '47%',
  },
});
