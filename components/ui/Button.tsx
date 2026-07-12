import { ActivityIndicator, Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { usePressScale } from '@/hooks/usePressScale';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

import { Icon, type IconName } from './Icon';
import { Text } from './Text';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  fullWidth?: boolean;
  style?: ViewStyle;
}

const SIZE_HEIGHT: Record<ButtonSize, number> = { sm: 40, md: 52, lg: 60 };
const SIZE_ICON: Record<ButtonSize, number> = { sm: 16, md: 20, lg: 22 };

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  style,
}: ButtonProps) {
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();
  const isInteractive = !disabled && !loading;
  const contentColor = textColorFor(variant);

  return (
    <AnimatedPressable
      onPress={isInteractive ? onPress : undefined}
      onPressIn={isInteractive ? onPressIn : undefined}
      onPressOut={isInteractive ? onPressOut : undefined}
      disabled={!isInteractive}
      accessibilityRole="button"
      accessibilityState={{ disabled: !isInteractive, busy: loading }}
      style={[
        styles.base,
        { height: SIZE_HEIGHT[size] },
        variantStyles[variant],
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        animatedStyle,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={contentColor} />
      ) : (
        <View style={styles.content}>
          {leadingIcon ? (
            <Icon name={leadingIcon} size={SIZE_ICON[size]} color={contentColor} />
          ) : null}
          <Text variant="button" color={contentColor}>
            {label}
          </Text>
          {trailingIcon ? (
            <Icon name={trailingIcon} size={SIZE_ICON[size]} color={contentColor} />
          ) : null}
        </View>
      )}
    </AnimatedPressable>
  );
}

function textColorFor(variant: ButtonVariant): string {
  if (variant === 'outline' || variant === 'ghost') return colors.primary;
  return colors.textInverse;
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[24],
    alignSelf: 'flex-start',
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
  },
  disabled: {
    opacity: 0.45,
  },
});

const variantStyles: Record<ButtonVariant, ViewStyle> = {
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.primaryLight },
  outline: {
    backgroundColor: colors.transparent,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  ghost: {
    backgroundColor: colors.transparent,
  },
};
