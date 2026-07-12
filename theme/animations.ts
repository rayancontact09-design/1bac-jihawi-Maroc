import {
  FadeIn,
  FadeInDown,
  FadeOut,
  SlideInDown,
  SlideInRight,
  SlideOutDown,
  ZoomIn,
  ZoomOut,
} from 'react-native-reanimated';

/** Shared motion durations (ms) so timing stays consistent app-wide. */
export const duration = {
  fast: 150,
  base: 250,
  slow: 400,
} as const;

/**
 * Reusable Reanimated layout-animation presets. Pass directly to a
 * component's `entering`/`exiting` prop, e.g. `<Animated.View entering={animations.fadeIn} />`.
 */
export const animations = {
  fadeIn: FadeIn.duration(duration.base),
  fadeInDown: FadeInDown.duration(duration.base),
  fadeOut: FadeOut.duration(duration.fast),
  slideInRight: SlideInRight.duration(duration.base),
  slideInDown: SlideInDown.duration(duration.base),
  slideOutDown: SlideOutDown.duration(duration.fast),
  scaleIn: ZoomIn.duration(duration.base),
  scaleOut: ZoomOut.duration(duration.fast),
} as const;
