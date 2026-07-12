import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/Icon';
import { FadeInView, ScaleInView } from '@/components/ui/Motion';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import type { Subject } from '@/constants/subjects';
import type { SubjectFeature } from '@/features/subjects/data/subjectFeatures';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

export interface FeaturePlaceholderScreenProps {
  subject: Subject;
  feature: SubjectFeature;
}

/**
 * Shared "content coming soon" page for every subject × content-type
 * combination (20 in total). One component, driven entirely by props —
 * routed to via the `[subjectId]/[feature]` dynamic segment.
 */
export function FeaturePlaceholderScreen({ subject, feature }: FeaturePlaceholderScreenProps) {
  return (
    <Screen>
      <FadeInView style={styles.topBar}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Retour"
          hitSlop={8}
          style={styles.backButton}
        >
          <Icon name="chevron-left" size={22} color={colors.textPrimary} />
        </Pressable>
      </FadeInView>

      <View style={styles.content}>
        <ScaleInView delay={80}>
          <View style={[styles.illustration, { backgroundColor: `${feature.color}1A` }]}>
            <Icon name={feature.icon} size={48} color={feature.color} />
          </View>
        </ScaleInView>

        <FadeInView delay={160}>
          <Text variant="h2" style={styles.title}>
            {feature.title}
          </Text>
          <Text variant="subtitle" color={colors.textSecondary} style={styles.subtitle}>
            {subject.label}
          </Text>
          <Text variant="body" color={colors.textSecondary} style={styles.comingSoon}>
            Content coming soon.
          </Text>
        </FadeInView>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[8],
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[32],
  },
  illustration: {
    width: 128,
    height: 128,
    borderRadius: radius['2xl'],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[24],
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginTop: spacing[4],
  },
  comingSoon: {
    textAlign: 'center',
    marginTop: spacing[16],
  },
});
