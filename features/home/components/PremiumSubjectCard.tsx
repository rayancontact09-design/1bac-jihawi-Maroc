import { LinearGradient } from 'expo-linear-gradient';
import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { usePressScale } from '@/hooks/usePressScale';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { shadows } from '@/theme/shadows';
import { spacing } from '@/theme/spacing';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface PremiumSubjectCardProps {
  icon: IconName;
  title: string;
  subtitle: string;
  color: string;
  onPress?: () => void;
}

/**
 * The visual highlight of the Home screen: a large subject card with a
 * gradient icon badge, a colored accent bar, a hairline border, a soft
 * shadow, a spring press + elevation-sink animation (shared `usePressScale`),
 * and an Android ripple tinted to the subject's color. Memoized since it's
 * rendered once per subject in a list and its props never change after the
 * initial data load.
 */
export const PremiumSubjectCard = memo(function PremiumSubjectCard({
  icon,
  title,
  subtitle,
  color,
  onPress,
}: PremiumSubjectCardProps) {
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      accessibilityRole="button"
      android_ripple={{ color: `${color}26` }}
      style={[styles.card, animatedStyle]}
    >
      <View style={[styles.accentBar, { backgroundColor: color }]} />

      <LinearGradient
        colors={[`${color}B3`, color]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.iconWrap}
      >
        <Icon name={icon} size={28} color={colors.textInverse} />
      </LinearGradient>

      <View style={styles.textBlock}>
        <Text variant="h2" numberOfLines={1}>
          {title}
        </Text>
        <Text
          variant="caption"
          color={colors.textSecondary}
          numberOfLines={1}
          style={styles.subtitle}
        >
          {subtitle}
        </Text>
      </View>

      <View style={styles.chevronWrap}>
        <Icon name="chevron-right" size={18} color={colors.textSecondary} />
      </View>
    </AnimatedPressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 96,
    backgroundColor: colors.surface,
    borderRadius: radius['2xl'],
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    paddingVertical: spacing[20],
    paddingHorizontal: spacing[20],
    overflow: 'hidden',
    ...shadows.small,
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: {
    flex: 1,
    marginHorizontal: spacing[16],
  },
  subtitle: {
    marginTop: spacing[8],
  },
  chevronWrap: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
