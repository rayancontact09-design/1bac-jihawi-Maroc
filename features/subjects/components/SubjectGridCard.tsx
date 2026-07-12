import { LinearGradient } from 'expo-linear-gradient';
import { memo } from 'react';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { usePressScale } from '@/hooks/usePressScale';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { shadows } from '@/theme/shadows';
import { spacing } from '@/theme/spacing';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface SubjectGridCardProps {
  icon: IconName;
  title: string;
  badge: string;
  color: string;
  onPress?: () => void;
  style?: ViewStyle;
}

/**
 * Visual, tinted grid tile for the Subjects tab: soft colored background
 * wash, large gradient icon badge, resource-count badge, hairline border,
 * soft shadow, spring press (shared `usePressScale`) + colored ripple.
 * Memoized since it's rendered once per subject in a static grid.
 */
export const SubjectGridCard = memo(function SubjectGridCard({
  icon,
  title,
  badge,
  color,
  onPress,
  style,
}: SubjectGridCardProps) {
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      accessibilityRole="button"
      android_ripple={{ color: `${color}26` }}
      style={[styles.card, animatedStyle, style]}
    >
      <LinearGradient
        pointerEvents="none"
        colors={[`${color}14`, `${color}05`]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <LinearGradient
        colors={[`${color}B3`, color]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.iconWrap}
      >
        <Icon name={icon} size={32} color={colors.textInverse} />
      </LinearGradient>

      <Text variant="title" numberOfLines={1} style={styles.title}>
        {title}
      </Text>

      <View style={[styles.badge, { backgroundColor: `${color}1A` }]}>
        <Text variant="label" color={color}>
          {badge}
        </Text>
      </View>
    </AnimatedPressable>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius['2xl'],
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: spacing[20],
    overflow: 'hidden',
    ...shadows.small,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[16],
  },
  title: {
    marginBottom: spacing[12],
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.full,
    paddingHorizontal: spacing[8],
    paddingVertical: spacing[4],
  },
});
