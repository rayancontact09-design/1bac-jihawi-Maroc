import { router } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { routes } from '@/navigation/routes';
import { OnboardingService } from '@/services/OnboardingService';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

import { OnboardingSlide } from './components/OnboardingSlide';
import { PaginationDots } from './components/PaginationDots';
import { onboardingSlides, type OnboardingSlideData } from './data/onboardingSlides';

const AnimatedFlatList = Animated.createAnimatedComponent(Animated.FlatList<OnboardingSlideData>);

/**
 * 3-slide onboarding pager shown only on first launch (see `app/index.tsx`,
 * which checks `OnboardingService.hasCompletedOnboarding()` before routing
 * here). Swipeable, with animated pagination dots, a skip link, and a CTA
 * that reads "Suivant" until the last slide, then "Commencer".
 */
export function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const listRef = useRef<Animated.FlatList<OnboardingSlideData>>(null);
  const scrollX = useSharedValue(0);
  const [index, setIndex] = useState(0);

  const completeOnboarding = useCallback(async () => {
    try {
      await OnboardingService.completeOnboarding();
    } finally {
      // Even if persisting the flag fails, don't trap the user on
      // onboarding — worst case they see it again next launch.
      router.replace(routes.home);
    }
  }, []);

  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollX.value = event.contentOffset.x;
  });

  const isLast = index === onboardingSlides.length - 1;

  const handleNext = useCallback(() => {
    if (isLast) {
      completeOnboarding();
      return;
    }
    listRef.current?.scrollToOffset({ offset: (index + 1) * width, animated: true });
  }, [completeOnboarding, index, isLast, width]);

  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      setIndex(Math.round(event.nativeEvent.contentOffset.x / width));
    },
    [width],
  );

  return (
    <Screen edges={['top', 'left', 'right']}>
      <Pressable
        onPress={completeOnboarding}
        accessibilityRole="button"
        hitSlop={8}
        style={styles.skip}
      >
        <Text variant="bodyMedium" color={colors.textSecondary}>
          Passer
        </Text>
      </Pressable>

      <AnimatedFlatList
        ref={listRef}
        data={onboardingSlides}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <OnboardingSlide slide={item} width={width} />}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        style={styles.list}
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing[24] }]}>
        <PaginationDots count={onboardingSlides.length} scrollX={scrollX} slideWidth={width} />
        <Button label={isLast ? 'Commencer' : 'Suivant'} onPress={handleNext} fullWidth />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  skip: {
    position: 'absolute',
    top: spacing[16],
    right: spacing[20],
    zIndex: 1,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[8],
  },
  list: {
    flex: 1,
  },
  footer: {
    paddingHorizontal: spacing[24],
    paddingTop: spacing[16],
    gap: spacing[20],
  },
});
