import { StyleSheet, View } from 'react-native';

import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

import { Text } from './Text';

export type BadgeVariant = 'success' | 'warning' | 'error' | 'info';

export interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
}

const VARIANT_COLOR: Record<BadgeVariant, string> = {
  success: colors.success,
  warning: colors.warning,
  error: colors.error,
  info: colors.primary,
};

const VARIANT_TINT: Record<BadgeVariant, string> = {
  success: colors.tint.success,
  warning: colors.tint.warning,
  error: colors.tint.error,
  info: colors.tint.info,
};

/** Small status label — success/warning/error/info. */
export function Badge({ label, variant = 'info' }: BadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor: VARIANT_TINT[variant] }]}>
      <Text variant="label" color={VARIANT_COLOR[variant]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[4],
    borderRadius: radius.full,
  },
});
