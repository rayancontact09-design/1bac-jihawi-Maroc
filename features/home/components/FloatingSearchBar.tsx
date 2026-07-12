import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Icon } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { shadows } from '@/theme/shadows';
import { spacing } from '@/theme/spacing';

const AnimatedView = Animated.createAnimatedComponent(View);

/**
 * Floating search affordance — overlaps the hero's bottom edge for a
 * layered, elevated feel. Disabled for now: search has no backing content
 * yet, so it only communicates what's coming. Still responds to touch
 * with a soft "focus" animation (border tint + scale) for tactile polish.
 */
export function FloatingSearchBar() {
  const focus = useSharedValue(0);

  const barStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(focus.value, [0, 1], [colors.border, colors.primary]),
    transform: [{ scale: 1 - focus.value * 0.01 }],
  }));

  const iconStyle = useAnimatedStyle(() => ({
    opacity: 0.7 + focus.value * 0.3,
  }));

  const handlePressIn = () => {
    focus.value = withTiming(1, { duration: 150 });
  };

  const handlePressOut = () => {
    focus.value = withTiming(0, { duration: 200 });
  };

  return (
    <View style={styles.wrapper}>
      <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut}>
        <AnimatedView style={[styles.bar, barStyle]}>
          <Animated.View style={iconStyle}>
            <Icon name="search" size={20} color={colors.primary} />
          </Animated.View>
          <Text variant="body" color={colors.textSecondary} style={styles.placeholder}>
            Rechercher un cours, résumé ou examen...
          </Text>
        </AnimatedView>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: spacing[20],
    marginTop: -28,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    height: 56,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing[20],
    ...shadows.medium,
  },
  placeholder: {
    flex: 1,
  },
});
