import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

export interface PremiumSectionHeaderProps {
  sectionLabel: string;
  icon: IconName;
  name: string;
  color: string;
  /** Mirrors layout and text alignment for RTL subjects (Arabic, ...). */
  rtl?: boolean;
}

/** Editorial section header: eyebrow label + gradient icon badge + category name. */
export function PremiumSectionHeader({
  sectionLabel,
  icon,
  name,
  color,
  rtl = false,
}: PremiumSectionHeaderProps) {
  return (
    <View style={styles.container}>
      <Text variant="label" color={color} style={[styles.eyebrow, rtl && styles.eyebrowRtl]}>
        {rtl ? sectionLabel : sectionLabel.toUpperCase()}
      </Text>
      <View style={[styles.row, rtl && styles.rowRtl]}>
        <LinearGradient
          colors={[`${color}CC`, color]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconBadge}
        >
          <Icon name={icon} size={22} color={colors.textInverse} />
        </LinearGradient>
        <Text variant="h3" style={rtl && styles.nameRtl}>
          {name}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing[16],
  },
  eyebrow: {
    letterSpacing: 1,
    marginBottom: spacing[8],
  },
  eyebrowRtl: {
    textAlign: 'right',
    writingDirection: 'rtl',
    letterSpacing: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
  },
  rowRtl: {
    flexDirection: 'row-reverse',
  },
  nameRtl: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
