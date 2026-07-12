import { StyleSheet, View } from 'react-native';

import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import type { SettingsItem } from '@/features/settings/data/settingsSections';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

import { SettingsListItem } from './SettingsListItem';

export interface SettingsSectionProps {
  title: string;
  items: SettingsItem[];
  onItemPress: (item: SettingsItem) => void;
}

export function SettingsSection({ title, items, onItemPress }: SettingsSectionProps) {
  return (
    <View style={styles.container}>
      <Text variant="label" color={colors.textSecondary} style={styles.title}>
        {title.toUpperCase()}
      </Text>
      <Card padded={false} style={styles.card}>
        {items.map((item, index) => (
          <SettingsListItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            showBorder={index !== items.length - 1}
            onPress={() => onItemPress(item)}
          />
        ))}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing[24],
  },
  title: {
    marginBottom: spacing[8],
    marginLeft: spacing[4],
  },
  card: {
    overflow: 'hidden',
  },
});
