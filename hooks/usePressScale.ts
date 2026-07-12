import { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const SPRING_CONFIG = { damping: 16, stiffness: 260, mass: 0.6 };

/**
 * Shared "press down" interaction used by every pressable in the design
 * system (Button, Card, CategoryCard, subject/feature cards, ...) so the
 * feel is consistent app-wide: a spring-based scale-down combined with a
 * 2px "sink" translateY, reading as the surface briefly losing elevation
 * under the finger and springing back up on release.
 */
export function usePressScale(pressedScale = 0.97) {
  const scale = useSharedValue(1);
  const sink = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { translateY: sink.value }],
  }));

  const onPressIn = () => {
    scale.value = withSpring(pressedScale, SPRING_CONFIG);
    sink.value = withSpring(2, SPRING_CONFIG);
  };

  const onPressOut = () => {
    scale.value = withSpring(1, SPRING_CONFIG);
    sink.value = withSpring(0, SPRING_CONFIG);
  };

  return { animatedStyle, onPressIn, onPressOut };
}
