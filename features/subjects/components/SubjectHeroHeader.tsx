import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import type { SubjectId } from '@/models/Subject';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

import { HeroChip } from './HeroChip';

export interface SubjectHeroHeaderProps {
  subjectId: SubjectId;
  icon: IconName;
  title: string;
  subtitle: string;
}

const HERO_CHIPS: { icon: IconName; label: string }[] = [
  { icon: 'book-open', label: 'Cours disponibles' },
  { icon: 'file-text', label: 'Résumés' },
  { icon: 'target', label: 'Quiz' },
];

/**
 * Full-bleed gradient hero used at the top of every subject detail page.
 * Gradient is dynamic per subject (`colors.homeSubject[subjectId]` →
 * `colors.homeSubjectDark[subjectId]`); layout, decoration and chips are
 * identical across all four subjects — only the injected data changes.
 */
export function SubjectHeroHeader({ subjectId, icon, title, subtitle }: SubjectHeroHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={[colors.homeSubject[subjectId], colors.homeSubjectDark[subjectId]]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.hero, { paddingTop: insets.top + spacing[12] }]}
    >
      <View pointerEvents="none" style={styles.decorLarge} />
      <View pointerEvents="none" style={styles.decorMedium} />
      <View pointerEvents="none" style={styles.decorSmall} />

      <Pressable
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel="Retour"
        hitSlop={8}
        style={styles.backButton}
      >
        <Icon name="chevron-left" size={22} color={colors.textInverse} />
      </Pressable>

      <View style={styles.content}>
        <View style={styles.iconWrap}>
          <Icon name={icon} size={36} color={colors.textInverse} />
        </View>

        <Text variant="h1" color={colors.textInverse} style={styles.title}>
          {title}
        </Text>
        <Text variant="body" color="rgba(255,255,255,0.85)" style={styles.subtitle}>
          {subtitle}
        </Text>

        <View style={styles.chipRow}>
          {HERO_CHIPS.map((chip) => (
            <HeroChip key={chip.label} icon={chip.icon} label={chip.label} />
          ))}
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[24],
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    overflow: 'hidden',
  },
  decorLarge: {
    position: 'absolute',
    top: -60,
    right: -50,
    width: 180,
    height: 180,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  decorMedium: {
    position: 'absolute',
    top: 10,
    right: 60,
    width: 70,
    height: 70,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  decorSmall: {
    position: 'absolute',
    bottom: -20,
    left: -20,
    width: 100,
    height: 100,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[12],
  },
  content: {
    alignItems: 'center',
  },
  iconWrap: {
    width: 88,
    height: 88,
    borderRadius: radius['2xl'],
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[16],
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    marginTop: spacing[4],
    textAlign: 'center',
    paddingHorizontal: spacing[16],
  },
  chipRow: {
    flexDirection: 'row',
    gap: spacing[8],
    marginTop: spacing[20],
  },
});
