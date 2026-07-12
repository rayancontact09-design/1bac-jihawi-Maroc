import { LinearGradient } from 'expo-linear-gradient';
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

export interface FeatureCardProps {
  icon: IconName;
  title: string;
  description: string;
  badge: string;
  color: string;
  onPress?: () => void;
}

/**
 * Premium dashboard-style content-type card used on the Subject Detail
 * screen (Cours, Résumés, Devoirs, Examens Régionaux, Quiz): gradient icon
 * badge, title + description, a small stat badge, trailing arrow,
 * press-scale + Android ripple. One reusable component for all five
 * content types across all four subjects — only props change.
 */
export function FeatureCard({ icon, title, description, badge, color, onPress }: FeatureCardProps) {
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
      <LinearGradient
        colors={[`${color}B3`, color]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.iconWrap}
      >
        <Icon name={icon} size={28} color={colors.textInverse} />
      </LinearGradient>

      <View style={styles.textBlock}>
        <Text variant="title">{title}</Text>
        <Text variant="caption" color={colors.textSecondary} style={styles.description}>
          {description}
        </Text>
        <View style={[styles.badge, { backgroundColor: `${color}14` }]}>
          <Text variant="label" color={color}>
            {badge}
          </Text>
        </View>
      </View>

      <Icon name="chevron-right" size={22} color={colors.textSecondary} />
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing[20],
    paddingHorizontal: spacing[20],
    overflow: 'hidden',
    ...shadows.medium,
  },
  iconWrap: {
    width: 60,
    height: 60,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: {
    flex: 1,
    marginHorizontal: spacing[16],
  },
  description: {
    marginTop: spacing[4],
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.full,
    paddingHorizontal: spacing[8],
    paddingVertical: spacing[4],
    marginTop: spacing[8],
  },
});
