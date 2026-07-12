import { StyleSheet, View } from 'react-native';

import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

import { Button } from './Button';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

export interface EmptyStateProps {
  icon: IconName;
  title: string;
  description: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

/** Generic empty-state block: icon, title, description, optional CTA button. */
export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onActionPress,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Icon name={icon} size={40} color={colors.primary} />
      </View>
      <Text variant="h3" style={styles.title}>
        {title}
      </Text>
      <Text variant="body" color={colors.textSecondary} style={styles.description}>
        {description}
      </Text>
      {actionLabel ? (
        <Button label={actionLabel} onPress={onActionPress} style={styles.action} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[32],
  },
  iconWrap: {
    width: 88,
    height: 88,
    borderRadius: radius['2xl'],
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[24],
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing[8],
  },
  description: {
    textAlign: 'center',
  },
  action: {
    marginTop: spacing[24],
  },
});
