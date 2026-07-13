import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/Icon';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

export interface DetailHeaderProps {
  onBack?: () => void;
  /** Optional element aligned on the right (e.g. a settings/action button). */
  rightSlot?: ReactNode;
}

/**
 * Shared top bar for detail screens pushed on top of a tab (Subject
 * detail, Cours, Résumés, ...). Must be rendered inside a `<Screen>` whose
 * `edges` includes `'top'` — this component only handles horizontal
 * padding and the button's own size, the safe-area top inset comes from
 * the enclosing `SafeAreaView` so the back button never sits under the
 * status bar / Dynamic Island.
 */
export function DetailHeader({ onBack, rightSlot }: DetailHeaderProps) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onBack ?? (() => router.back())}
        accessibilityRole="button"
        accessibilityLabel="Retour"
        hitSlop={8}
        style={styles.backButton}
      >
        <Icon name="chevron-left" size={22} color={colors.textPrimary} />
      </Pressable>

      {rightSlot ? <View style={styles.rightSlot}>{rightSlot}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
    paddingHorizontal: spacing[20],
    paddingTop: spacing[12],
    paddingBottom: spacing[12],
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightSlot: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
