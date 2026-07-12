import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { subjects } from '@/constants/subjects';
import { routes } from '@/navigation/routes';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

import { PremiumSubjectCard } from './PremiumSubjectCard';
import { SectionHeader } from './SectionHeader';

export function SubjectsSection() {
  return (
    <View style={styles.container}>
      <SectionHeader title="Main Subjects" />
      <View style={styles.list}>
        {subjects.map((subject) => (
          <PremiumSubjectCard
            key={subject.id}
            icon={subject.icon}
            title={subject.label}
            subtitle={subject.description}
            color={colors.homeSubject[subject.id]}
            onPress={() => router.push(routes.subject(subject.id))}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing[20],
    marginTop: spacing[40],
  },
  list: {
    gap: spacing[16],
  },
});
