import { StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

export interface HeroChipProps {
  icon: IconName;
  label: string;
}

/** Small decorative pill shown in a row under the Subject Detail hero's subtitle. */
export function HeroChip({ icon, label }: HeroChipProps) {
  return (
    <View style={styles.chip}>
      <Icon name={icon} size={14} color={colors.textInverse} />
      <Text variant="label" color={colors.textInverse} style={styles.label}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[4],
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: radius.full,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[8],
  },
  label: {
    opacity: 0.95,
  },
});
