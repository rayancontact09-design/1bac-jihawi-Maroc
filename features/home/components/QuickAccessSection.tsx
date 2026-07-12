import { useCallback, useMemo } from 'react';
import { FlatList, StyleSheet, View, useWindowDimensions, type ListRenderItem } from 'react-native';

import { spacing } from '@/theme/spacing';

import { quickAccessItems, type QuickAccessItem } from '../data/quickAccessItems';

import { QuickAccessCard } from './QuickAccessCard';
import { SectionHeader } from './SectionHeader';

export interface QuickAccessSectionProps {
  onItemPress: (itemId: string) => void;
}

const SIDE_PADDING = spacing[20];
const CARD_GAP = spacing[16];
/** How many cards should be visible at once — a fraction so the next one always peeks in. */
const VISIBLE_CARDS = 2.6;
const MIN_CARD_WIDTH = 120;
const MAX_CARD_WIDTH = 140;

/**
 * Horizontally snapping carousel of shortcut cards, App Store / Spotify
 * style. Card width is derived from the screen width (clamped to
 * 120–140px) so ~2.5–3 cards show at once on any device and the next
 * card always peeks in from the right — the content is guaranteed to be
 * wider than the viewport, so there's always something to swipe to.
 */
export function QuickAccessSection({ onItemPress }: QuickAccessSectionProps) {
  const { width: screenWidth } = useWindowDimensions();

  const cardWidth = useMemo(() => {
    const available = screenWidth - SIDE_PADDING * 2 - CARD_GAP * (VISIBLE_CARDS - 1);
    const raw = available / VISIBLE_CARDS;
    return Math.min(MAX_CARD_WIDTH, Math.max(MIN_CARD_WIDTH, raw));
  }, [screenWidth]);

  const snapInterval = cardWidth + CARD_GAP;

  const renderItem = useCallback<ListRenderItem<QuickAccessItem>>(
    ({ item }) => (
      <QuickAccessCard
        icon={item.icon}
        label={item.label}
        color={item.color}
        width={cardWidth}
        onPress={() => onItemPress(item.id)}
      />
    ),
    [cardWidth, onItemPress],
  );

  return (
    <View style={styles.container}>
      <SectionHeader title="Quick Access" style={styles.title} />
      <FlatList
        data={quickAccessItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={snapInterval}
        snapToAlignment="start"
        decelerationRate="fast"
        disableIntervalMomentum
        scrollEnabled
        directionalLockEnabled
        nestedScrollEnabled
        contentContainerStyle={styles.row}
        ItemSeparatorComponent={ItemSeparator}
      />
    </View>
  );
}

function ItemSeparator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing[40],
  },
  title: {
    paddingHorizontal: SIDE_PADDING,
  },
  row: {
    paddingHorizontal: SIDE_PADDING,
  },
  separator: {
    width: CARD_GAP,
  },
});
