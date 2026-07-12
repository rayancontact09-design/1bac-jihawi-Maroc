import { StyleSheet, View } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';

import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

export interface PaginationDotsProps {
  count: number;
  scrollX: SharedValue<number>;
  slideWidth: number;
}

/** Pagination dots that smoothly grow/fade as the pager scrolls between slides. */
export function PaginationDots({ count, scrollX, slideWidth }: PaginationDotsProps) {
  return (
    <View style={styles.row}>
      {Array.from({ length: count }, (_, index) => (
        <Dot key={index} index={index} scrollX={scrollX} slideWidth={slideWidth} />
      ))}
    </View>
  );
}

interface DotProps {
  index: number;
  scrollX: SharedValue<number>;
  slideWidth: number;
}

function Dot({ index, scrollX, slideWidth }: DotProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * slideWidth, index * slideWidth, (index + 1) * slideWidth];
    const width = interpolate(scrollX.value, input, [8, 24, 8], 'clamp');
    const opacity = interpolate(scrollX.value, input, [0.3, 1, 0.3], 'clamp');
    return { width, opacity };
  });

  return <Animated.View style={[styles.dot, animatedStyle]} />;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[8],
  },
  dot: {
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
  },
});
