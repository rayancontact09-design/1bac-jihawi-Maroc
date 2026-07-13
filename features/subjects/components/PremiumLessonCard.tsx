import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Icon } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { usePressScale } from '@/hooks/usePressScale';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { shadows } from '@/theme/shadows';
import { spacing } from '@/theme/spacing';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface PremiumLessonCardProps {
  title: string;
  color: string;
  onPress?: () => void;
  /** Mirrors layout, text alignment and chevron direction for RTL subjects (Arabic, ...). */
  rtl?: boolean;
}

/** One rounded, elevated lesson row with a leading accent dot, title, and trailing chevron. */
export function PremiumLessonCard({ title, color, onPress, rtl = false }: PremiumLessonCardProps) {
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      accessibilityRole="button"
      android_ripple={{ color: `${color}1A` }}
      style={[styles.card, rtl && styles.cardRtl, animatedStyle]}
    >
      <View style={[styles.dot, { backgroundColor: color }, rtl && styles.dotRtl]} />
      <Text variant="bodyMedium" style={[styles.title, rtl && styles.titleRtl]}>
        {title}
      </Text>
      <Icon name={rtl ? 'chevron-left' : 'chevron-right'} size={20} color={colors.textSecondary} />
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingVertical: spacing[16],
    paddingHorizontal: spacing[16],
    marginBottom: spacing[12],
    ...shadows.small,
  },
  cardRtl: {
    flexDirection: 'row-reverse',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
    marginRight: spacing[12],
  },
  dotRtl: {
    marginRight: 0,
    marginLeft: spacing[12],
  },
  title: {
    flex: 1,
    marginRight: spacing[12],
  },
  titleRtl: {
    marginRight: 0,
    marginLeft: spacing[12],
    textAlign: 'right',
    writingDirection: 'rtl',
  },
});
