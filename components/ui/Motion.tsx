import { useMemo, type ReactNode } from 'react';
import type { ViewStyle } from 'react-native';
import Animated, { FadeIn, SlideInDown, ZoomIn } from 'react-native-reanimated';

import { duration } from '@/theme/animations';

export interface MotionProps {
  children: ReactNode;
  delay?: number;
  style?: ViewStyle;
}

/**
 * Fades content in once on mount.
 *
 * The `entering` builder is memoized on `delay`: Reanimated re-runs an
 * entrance animation whenever it receives a *new* `entering` object, so
 * building `FadeIn.duration(...)` inline on every render would replay the
 * animation on every re-render of the parent (safe-area settling, state
 * updates elsewhere in the tree, etc). Memoizing keeps the same builder
 * instance across re-renders, so it only ever plays once per mount — and
 * plays again only if the component actually unmounts and remounts (e.g.
 * navigating away from the screen and back).
 */
export function FadeInView({ children, delay = 0, style }: MotionProps) {
  const entering = useMemo(() => FadeIn.duration(duration.base).delay(delay), [delay]);

  return (
    <Animated.View entering={entering} style={style}>
      {children}
    </Animated.View>
  );
}

/** Slides content up from below once on mount, combined with a fade. See `FadeInView` for why `entering` is memoized. */
export function SlideInView({ children, delay = 0, style }: MotionProps) {
  const entering = useMemo(
    () => SlideInDown.duration(duration.base).delay(delay).springify().damping(16),
    [delay],
  );

  return (
    <Animated.View entering={entering} style={style}>
      {children}
    </Animated.View>
  );
}

/** Scales content in from slightly smaller than 1x once on mount, combined with a fade. See `FadeInView` for why `entering` is memoized. */
export function ScaleInView({ children, delay = 0, style }: MotionProps) {
  const entering = useMemo(
    () => ZoomIn.duration(duration.base).delay(delay).springify().damping(16),
    [delay],
  );

  return (
    <Animated.View entering={entering} style={style}>
      {children}
    </Animated.View>
  );
}
