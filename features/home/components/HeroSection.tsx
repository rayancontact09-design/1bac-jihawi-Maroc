import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { usePressScale } from '@/hooks/usePressScale';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

/** ~25% shorter than the original 220px hero, for a lighter, less dominant banner. */
const HERO_CONTENT_HEIGHT = 165;

export interface HeroSectionProps {
  onSettingsPress?: () => void;
}

/**
 * Branded hero banner: a layered gradient (base color wash + a soft
 * diagonal light sheen) for depth, subtle floating shapes, app name +
 * tagline, and a premium bordered icon button. The title is the clear
 * visual focus; the tagline stays deliberately quiet.
 */
export function HeroSection({ onSettingsPress }: HeroSectionProps) {
  const insets = useSafeAreaInsets();
  const settingsButton = usePressScale(0.9);

  return (
    <LinearGradient
      colors={[colors.primary, colors.primaryDark]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.hero,
        { paddingTop: insets.top + spacing[16], height: insets.top + HERO_CONTENT_HEIGHT },
      ]}
    >
      {/* Soft diagonal sheen layered over the base gradient for a sense of light and depth. */}
      <LinearGradient
        pointerEvents="none"
        colors={['rgba(255,255,255,0.14)', 'rgba(255,255,255,0)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.7, y: 0.9 }}
        style={StyleSheet.absoluteFill}
      />

      <View pointerEvents="none" style={styles.glow} />
      <View pointerEvents="none" style={styles.decorRing} />
      <View pointerEvents="none" style={styles.decorDot} />
      <View pointerEvents="none" style={styles.decorIcon}>
        <Icon name="graduation-cap" size={110} color="rgba(255,255,255,0.06)" strokeWidth={1.2} />
      </View>

      <View style={styles.row}>
        <View style={styles.titleBlock}>
          <View style={styles.titleRow}>
            <Icon name="book-open" size={18} color="rgba(255,255,255,0.9)" strokeWidth={2.2} />
            <Text variant="h1" color={colors.textInverse} style={styles.title} numberOfLines={1}>
              1BAC Jihawi Maroc
            </Text>
          </View>
          <Text
            variant="caption"
            color="rgba(255,255,255,0.65)"
            style={styles.subtitle}
            numberOfLines={1}
          >
            Prépare ton examen régional efficacement
          </Text>
        </View>

        <Pressable
          onPress={onSettingsPress}
          onPressIn={settingsButton.onPressIn}
          onPressOut={settingsButton.onPressOut}
          accessibilityRole="button"
          accessibilityLabel="Paramètres"
          hitSlop={8}
        >
          <Animated.View style={[styles.settingsButton, settingsButton.animatedStyle]}>
            <Icon name="settings" size={20} color={colors.textInverse} />
          </Animated.View>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: spacing[24],
    borderBottomLeftRadius: radius['2xl'],
    borderBottomRightRadius: radius['2xl'],
    overflow: 'hidden',
  },
  glow: {
    position: 'absolute',
    top: -120,
    left: '50%',
    marginLeft: -140,
    width: 280,
    height: 280,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.09)',
  },
  decorRing: {
    position: 'absolute',
    top: -50,
    right: -45,
    width: 150,
    height: 150,
    borderRadius: radius.full,
    borderWidth: 18,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  decorDot: {
    position: 'absolute',
    bottom: 12,
    left: -18,
    width: 64,
    height: 64,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  decorIcon: {
    position: 'absolute',
    bottom: -22,
    right: -14,
    transform: [{ rotate: '-12deg' }],
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleBlock: {
    flex: 1,
    paddingRight: spacing[16],
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
  },
  title: {
    flexShrink: 1,
  },
  subtitle: {
    marginTop: spacing[4],
  },
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
