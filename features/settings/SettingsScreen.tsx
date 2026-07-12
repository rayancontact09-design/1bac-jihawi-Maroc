import { router, type Href } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { Header } from '@/components/layout/Header';
import { Screen } from '@/components/ui/Screen';
import { usePlaceholderAction } from '@/hooks/usePlaceholderAction';
import { spacing } from '@/theme/spacing';

import { SettingsSection } from './components/SettingsSection';
import { settingsSections, type SettingsItem } from './data/settingsSections';

export function SettingsScreen() {
  const triggerPlaceholder = usePlaceholderAction();

  const handleItemPress = (item: SettingsItem) => {
    if (item.route) {
      router.push(item.route as Href);
      return;
    }
    triggerPlaceholder(item.label);
  };

  return (
    <Screen>
      <Header title="Settings" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
        {settingsSections.map((section) => (
          <SettingsSection
            key={section.title}
            title={section.title}
            items={section.items}
            onItemPress={handleItemPress}
          />
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: {
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[32],
  },
});
