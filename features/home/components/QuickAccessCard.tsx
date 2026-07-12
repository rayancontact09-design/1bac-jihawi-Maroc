import { LinearGradient } from 'expo-linear-gradient';
import { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';

import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { usePressScale } from '@/hooks/usePressScale';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { shadows } from '@/theme/shadows';
import { spacing } from '@/theme/spacing';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const QUICK_ACCESS_CARD_HEIGHT = 110;

export interface QuickAccessCardProps {
  icon: IconName;
  label: string;
  color: string;
  /** Card width in px — computed by the carousel from screen width so the peek effect holds on every device. */
  width: number;
  onPress?: () => void;
}

/**
 * Premium shortcut card for the Quick Access carousel: a floating white
 * card (hairline border + soft shadow of its own, not just the icon)
 * containing a soft gradient icon badge and a label. Width is driven by
 * the parent carousel, not fixed here. Memoized since it's rendered once
 * per item in the carousel.
 */
export const QuickAccessCard = memo(function QuickAccessCard({
  icon,
  label,
  color,
  width,
  onPress,
}: QuickAccessCardProps) {
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      accessibilityRole="button"
      android_ripple={{ color: `${color}1F` }}
      style={[styles.card, { width }, animatedStyle]}
    >
      <LinearGradient
        colors={[`${color}33`, `${color}12`]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.iconWrap}
      >
        <Icon name={icon} size={24} color={color} />
      </LinearGradient>
      <Text variant="label" color={colors.textPrimary} style={styles.label} numberOfLines={2}>
        {label}
      </Text>
    </AnimatedPressable>
  );
});

const styles = StyleSheet.create({
  card: {
    height: QUICK_ACCESS_CARD_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    paddingHorizontal: spacing[12],
    ...shadows.small,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[8],
  },
  label: {
    textAlign: 'center',
  },
});
