import { router, type Href } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { routes } from '@/navigation/routes';
import { OnboardingService } from '@/services/OnboardingService';
import { colors } from '@/theme/colors';

const FADE_IN_MS = 500;
const HOLD_MS = 900;
const FADE_OUT_MS = 400;
/** Total splash duration: fade in, hold, fade out — ~1800ms. */
const LOGO_SIZE = 176;

/**
 * Premium splash screen: white background, the official logo centered,
 * fading and scaling in, holding briefly, then fading out before handing
 * off to the app. No spinner — the animation itself communicates loading.
 *
 * While the animation plays, we check whether onboarding was already
 * completed; first launch (or if the check fails — better to show
 * onboarding once more than skip it) goes to `/onboarding`, every launch
 * after that goes straight to `/(tabs)`. The check runs in parallel with
 * the ~1800ms animation, so it never adds visible delay.
 */
export default function SplashScreen() {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.92);
  const destinationRef = useRef<Href>(routes.onboarding);

  useEffect(() => {
    OnboardingService.hasCompletedOnboarding()
      .then((hasCompleted) => {
        destinationRef.current = hasCompleted ? routes.home : routes.onboarding;
      })
      .catch(() => {
        // Leave destinationRef at its onboarding default.
      });
  }, []);

  useEffect(() => {
    const enterApp = () => router.replace(destinationRef.current);

    scale.value = withTiming(1, { duration: FADE_IN_MS });
    opacity.value = withSequence(
      withTiming(1, { duration: FADE_IN_MS }),
      withDelay(
        HOLD_MS,
        withTiming(0, { duration: FADE_OUT_MS }, (finished) => {
          if (finished) {
            runOnJS(enterApp)();
          }
        }),
      ),
    );
  }, [opacity, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={animatedStyle}>
        <Image source={require('../assets/logo.png')} style={styles.logo} resizeMode="contain" />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  logo: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
  },
});
