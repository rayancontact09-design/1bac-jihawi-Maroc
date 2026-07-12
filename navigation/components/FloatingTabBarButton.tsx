import { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Icon, type IconName } from '@/components/ui/Icon';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { fontFamily } from '@/theme/typography';

export interface FloatingTabBarButtonProps {
  icon: IconName;
  label: string;
  isFocused: boolean;
  onPress: () => void;
  onLongPress: () => void;
}

const ACTIVE_ICON_SCALE = 1.15;
const ICON_SIZE = 24;

/**
 * One tab: icon crossfades between muted/active tint (rather than snapping
 * the SVG stroke color, which can't be tweened directly) while scaling up
 * with a spring; label swaps to semibold and animates to the active color.
 */
export function FloatingTabBarButton({
  icon,
  label,
  isFocused,
  onPress,
  onLongPress,
}: FloatingTabBarButtonProps) {
  const scale = useSharedValue(1);
  const progress = useSharedValue(isFocused ? 1 : 0);

  useEffect(() => {
    scale.value = withSpring(isFocused ? ACTIVE_ICON_SCALE : 1, { damping: 14, stiffness: 220 });
    progress.value = withTiming(isFocused ? 1 : 0, { duration: 200 });
  }, [isFocused, progress, scale]);

  const scaleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const activeIconStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
  }));

  const inactiveIconStyle = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
  }));

  const labelStyle = useAnimatedStyle(() => ({
    color: interpolateColor(progress.value, [0, 1], [colors.textSecondary, colors.primary]),
    opacity: 0.6 + progress.value * 0.4,
  }));

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityState={{ selected: isFocused }}
      android_ripple={{ color: `${colors.primary}1A`, borderless: true, radius: 28 }}
      style={styles.button}
    >
      <Animated.View style={[styles.iconStack, scaleStyle]}>
        <Animated.View style={[styles.iconLayer, inactiveIconStyle]}>
          <Icon name={icon} size={ICON_SIZE} color={colors.textSecondary} strokeWidth={2} />
        </Animated.View>
        <Animated.View style={[styles.iconLayer, styles.iconOverlay, activeIconStyle]}>
          <Icon name={icon} size={ICON_SIZE} color={colors.primary} strokeWidth={2.4} />
        </Animated.View>
      </Animated.View>

      <Animated.Text
        style={[styles.label, isFocused && styles.labelActive, labelStyle]}
        numberOfLines={1}
      >
        {label}
      </Animated.Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
    gap: spacing[4],
  },
  iconStack: {
    width: ICON_SIZE,
    height: ICON_SIZE,
  },
  iconLayer: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  label: {
    fontFamily: fontFamily.bodyMedium,
    fontSize: 11,
    lineHeight: 14,
  },
  labelActive: {
    fontFamily: fontFamily.bodySemiBold,
  },
});
