import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export interface HeaderProps {
  title: string;
  subtitle?: string;
}

/**
 * Simple screen header used at the top of each top-level route. Kept
 * separate from navigation headers (which Expo Router hides by default
 * here) so every screen controls its own hero/title area.
 */
export function Header({ title, subtitle }: HeaderProps) {
  return (
    <View style={styles.container}>
      <Text variant="h1">{title}</Text>
      {subtitle ? (
        <Text variant="body" color={colors.textSecondary} style={styles.subtitle}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[16],
    paddingBottom: spacing[12],
  },
  subtitle: {
    marginTop: spacing[4],
  },
});
