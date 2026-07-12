import { Pressable, StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export interface SettingsListItemProps {
  icon: IconName;
  label: string;
  showBorder?: boolean;
  onPress?: () => void;
}

/** Single row inside a SettingsSection: leading icon, label, trailing chevron. */
export function SettingsListItem({
  icon,
  label,
  showBorder = true,
  onPress,
}: SettingsListItemProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.row,
        showBorder && styles.rowBorder,
        pressed && styles.rowPressed,
      ]}
    >
      <View style={styles.rowLeft}>
        <Icon name={icon} size={20} color={colors.primary} />
        <Text variant="bodyMedium" style={styles.label}>
          {label}
        </Text>
      </View>
      <Icon name="chevron-right" size={18} color={colors.textSecondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing[16],
    paddingHorizontal: spacing[16],
  },
  rowPressed: {
    backgroundColor: colors.surfaceAlt,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    marginLeft: spacing[12],
  },
});
