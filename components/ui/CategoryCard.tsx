import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { usePressScale } from '@/hooks/usePressScale';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { shadows } from '@/theme/shadows';
import { spacing } from '@/theme/spacing';

import { Icon, type IconName } from './Icon';
import { Text } from './Text';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface CategoryCardProps {
  icon: IconName;
  title: string;
  subtitle?: string;
  color?: string;
  onPress?: () => void;
  /** Controls sizing/positioning (e.g. `{ flexBasis: '47%' }` in a grid) — the card itself has no fixed width. */
  style?: ViewStyle;
}

/**
 * Grid tile for a category/subject: colored icon badge + title + optional
 * subtitle. Generic — takes plain props rather than a domain model, so it
 * can be reused anywhere a "pick one of these" grid is needed. Has no
 * intrinsic width; the caller sizes it via `style` (flexBasis, flex, etc).
 */
export function CategoryCard({
  icon,
  title,
  subtitle,
  color = colors.primary,
  onPress,
  style,
}: CategoryCardProps) {
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      accessibilityRole="button"
      style={[styles.card, animatedStyle, style]}
    >
      <View style={[styles.iconWrap, { backgroundColor: `${color}1A` }]}>
        <Icon name={icon} size={26} color={color} />
      </View>
      <Text variant="title" style={styles.title}>
        {title}
      </Text>
      {subtitle ? (
        <Text variant="caption" color={colors.textSecondary}>
          {subtitle}
        </Text>
      ) : null}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing[16],
    ...shadows.small,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[12],
  },
  title: {
    marginBottom: spacing[4],
  },
});
