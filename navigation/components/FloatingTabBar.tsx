import { useEffect, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { tabConfig } from '@/navigation/tabConfig';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { shadows } from '@/theme/shadows';
import { spacing } from '@/theme/spacing';

import { FloatingTabBarButton } from './FloatingTabBarButton';

/**
 * Minimal shape this component needs from React Navigation's bottom-tab-bar
 * props. `expo-router` doesn't re-export `BottomTabBarProps` from its
 * public entry point, so this is a structurally-compatible subset instead
 * of an unstable deep import; `emit`'s return is typed loosely since its
 * real type is a conditional generic that varies per event name.
 */
export interface FloatingTabBarProps {
  state: {
    index: number;
    routes: { key: string; name: string }[];
  };
  navigation: {
    navigate: (name: string) => void;
    emit: (event: {
      type: 'tabPress' | 'tabLongPress';
      target: string;
      canPreventDefault?: boolean;
    }) => any;
  };
}

const BAR_SIDE_MARGIN = spacing[20];
const BAR_INNER_PADDING = spacing[8];
const INDICATOR_INSET = spacing[8];
const INDICATOR_SIDE_GAP = spacing[8];

/**
 * Custom floating bottom tab bar: rounded surface with soft shadow,
 * hovering above the safe area, with a spring-animated pill sliding
 * behind the active tab. Purely presentational — navigation/routes are
 * untouched, this only replaces how the existing tabs are rendered.
 */
export function FloatingTabBar({ state, navigation }: FloatingTabBarProps) {
  const insets = useSafeAreaInsets();
  const [barWidth, setBarWidth] = useState(0);

  const routeCount = state.routes.length;
  const slotWidth = barWidth > 0 ? (barWidth - BAR_INNER_PADDING * 2) / routeCount : 0;
  const pillWidth = slotWidth > 0 ? slotWidth - INDICATOR_SIDE_GAP * 2 : 0;

  const indicatorX = useSharedValue(0);

  useEffect(() => {
    if (slotWidth > 0) {
      indicatorX.value = withSpring(
        BAR_INNER_PADDING + state.index * slotWidth + INDICATOR_SIDE_GAP,
        { damping: 18, stiffness: 180 },
      );
    }
  }, [state.index, slotWidth, indicatorX]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
    width: pillWidth,
  }));

  const handleLayout = (event: LayoutChangeEvent) => {
    setBarWidth(event.nativeEvent.layout.width);
  };

  return (
    <View style={styles.wrapper}>
      <View
        style={[styles.bar, { marginBottom: Math.max(insets.bottom, spacing[16]) }]}
        onLayout={handleLayout}
      >
        {pillWidth > 0 ? (
          <Animated.View pointerEvents="none" style={[styles.indicator, indicatorStyle]} />
        ) : null}

        {state.routes.map((route, index) => {
          const tab = tabConfig.find((entry) => entry.name === route.name) ?? tabConfig[0];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({ type: 'tabLongPress', target: route.key });
          };

          return (
            <FloatingTabBarButton
              key={route.key}
              icon={tab.icon}
              label={tab.label}
              isFocused={isFocused}
              onPress={onPress}
              onLongPress={onLongPress}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: BAR_SIDE_MARGIN,
    paddingTop: spacing[8],
    backgroundColor: colors.background,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius['2xl'],
    paddingHorizontal: BAR_INNER_PADDING,
    paddingVertical: spacing[8],
    ...shadows.large,
  },
  indicator: {
    position: 'absolute',
    top: INDICATOR_INSET,
    bottom: INDICATOR_INSET,
    borderRadius: radius.full,
    backgroundColor: `${colors.primary}1F`,
  },
});
