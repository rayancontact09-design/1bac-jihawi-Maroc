import { StyleSheet, type TextStyle } from 'react-native';

import { Text } from '@/components/ui/Text';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export interface SectionHeaderProps {
  title: string;
  style?: TextStyle;
}

/** Consistent section title used across the Home screen — one place to tune the rhythm. */
export function SectionHeader({ title, style }: SectionHeaderProps) {
  return (
    <Text variant="h2" color={colors.textPrimary} style={[styles.title, style]}>
      {title}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: spacing[20],
    letterSpacing: 0.2,
  },
});
