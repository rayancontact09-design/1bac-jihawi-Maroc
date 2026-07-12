import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FadeInView, SlideInView } from '@/components/ui/Motion';
import { Screen } from '@/components/ui/Screen';
import type { Subject } from '@/constants/subjects';
import { routes } from '@/navigation/routes';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

import { FeatureCard } from './components/FeatureCard';
import { SubjectHeroHeader } from './components/SubjectHeroHeader';
import { subjectFeatures } from './data/subjectFeatures';

export interface SubjectDetailScreenProps {
  subject: Subject;
}

/**
 * Master subject detail page, reused by all four subjects: dynamic
 * gradient hero + one premium FeatureCard per content type (Cours,
 * Résumés, Devoirs Surveillés, Examens Régionaux, Quiz), generated from
 * `subjectFeatures` — no per-subject or per-card duplication. Only the
 * injected `subject` (colors, title, icon, tagline) changes.
 */
export function SubjectDetailScreen({ subject }: SubjectDetailScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <Screen edges={['left', 'right']}>
      <View style={styles.flex}>
        <LinearGradient
          colors={[colors.background, colors.surface]}
          style={StyleSheet.absoluteFill}
        />
        <View pointerEvents="none" style={styles.decorShape} />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + spacing[40] }}
        >
          <FadeInView>
            <SubjectHeroHeader
              subjectId={subject.id}
              icon={subject.icon}
              title={subject.label}
              subtitle={subject.tagline}
            />
          </FadeInView>

          <View style={styles.list}>
            {subjectFeatures.map((feature, index) => (
              <SlideInView key={feature.id} delay={index * 70}>
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  badge={feature.badge}
                  color={feature.color}
                  onPress={() => router.push(routes.subjectFeature(subject.id, feature.id))}
                />
              </SlideInView>
            ))}
          </View>
        </ScrollView>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  decorShape: {
    position: 'absolute',
    top: 260,
    right: -60,
    width: 160,
    height: 160,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceAlt,
  },
  list: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[24],
    gap: spacing[12],
  },
});
