import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/ui/Icon';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { shadows } from '@/theme/shadows';

export interface OnboardingIllustrationProps {
  icon: IconName;
  accentIcon: IconName;
  color: string;
}

/**
 * Modern abstract illustration built from the design system's own
 * primitives (gradient + icon + soft shapes) rather than a static image —
 * same visual language as the app's hero banners, so onboarding feels
 * continuous with the rest of the app instead of a bolted-on asset.
 */
export function OnboardingIllustration({ icon, accentIcon, color }: OnboardingIllustrationProps) {
  return (
    <View style={styles.wrapper}>
      <View pointerEvents="none" style={[styles.ring, { borderColor: `${color}22` }]} />
      <LinearGradient
        colors={[`${color}33`, `${color}0D`]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.circle}
      >
        <Icon name={icon} size={72} color={color} strokeWidth={1.6} />
      </LinearGradient>
      <View style={[styles.accentBadge, { backgroundColor: color }, shadows.medium]}>
        <Icon name={accentIcon} size={22} color={colors.textInverse} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 240,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: radius.full,
    borderWidth: 16,
  },
  circle: {
    width: 188,
    height: 188,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accentBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    width: 52,
    height: 52,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.surface,
  },
});
