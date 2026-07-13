import { Pressable, StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

export interface CategorySectionItem {
  id: string;
  title: string;
}

export interface CategorySectionProps {
  icon: IconName;
  name: string;
  color: string;
  items: CategorySectionItem[];
  onPressItem: (itemId: string) => void;
}

/** One category's header (icon + name) followed by its content rows. */
export function CategorySection({ icon, name, color, items, onPressItem }: CategorySectionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.iconBadge, { backgroundColor: `${color}1A` }]}>
          <Icon name={icon} size={18} color={color} />
        </View>
        <Text variant="title">{name}</Text>
      </View>

      <View style={styles.list}>
        {items.map((item, index) => (
          <Pressable
            key={item.id}
            onPress={() => onPressItem(item.id)}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.row,
              index < items.length - 1 && styles.rowBorder,
              pressed && styles.rowPressed,
            ]}
          >
            <Text variant="body" style={styles.rowTitle}>
              {item.title}
            </Text>
            <Icon name="chevron-right" size={18} color={colors.textSecondary} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing[24],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    marginBottom: spacing[12],
  },
  iconBadge: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[16],
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowPressed: {
    backgroundColor: colors.surfaceAlt,
  },
  rowTitle: {
    flex: 1,
    marginRight: spacing[12],
  },
});
