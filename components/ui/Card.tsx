import { Pressable, StyleSheet, View, type ViewProps, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { usePressScale } from '@/hooks/usePressScale';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { shadows } from '@/theme/shadows';
import { spacing } from '@/theme/spacing';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type CardVariant = 'default' | 'elevated' | 'clickable';

export interface CardProps extends ViewProps {
  variant?: CardVariant;
  padded?: boolean;
  onPress?: () => void;
}

/**
 * Base surface used across the app for cards, list rows and grouped
 * content — rounded corners + background, with elevation/interactivity
 * controlled by `variant`.
 *
 * - `default`: bordered, soft shadow, static.
 * - `elevated`: borderless, stronger shadow, static.
 * - `clickable`: `default` styling plus a press-scale animation; requires `onPress`.
 */
export function Card({
  variant = 'default',
  padded = true,
  style,
  children,
  onPress,
  ...rest
}: CardProps) {
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();

  if (variant === 'clickable') {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        accessibilityRole="button"
        style={[styles.card, variantStyles.default, padded && styles.padded, animatedStyle, style]}
      >
        {children}
      </AnimatedPressable>
    );
  }

  return (
    <View style={[styles.card, variantStyles[variant], padded && styles.padded, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
  },
  padded: {
    padding: spacing[16],
  },
});

const variantStyles: Record<'default' | 'elevated', ViewStyle> = {
  default: {
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.small,
  },
  elevated: {
    ...shadows.large,
  },
};
