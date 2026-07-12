import { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';
import { textVariants } from '@/theme/typography';

import { Icon, type IconName } from './Icon';
import { Text } from './Text';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  leadingIcon?: IconName;
  error?: string;
  success?: boolean;
  helperText?: string;
}

/**
 * Modern rounded text field. Border color communicates state: primary
 * when focused, error red when `error` is set, success green when
 * `success` is true, neutral border otherwise.
 */
export function Input({
  label,
  leadingIcon,
  error,
  success,
  helperText,
  onFocus,
  onBlur,
  ...rest
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const borderColor = error
    ? colors.error
    : success
      ? colors.success
      : isFocused
        ? colors.primary
        : colors.border;

  return (
    <View style={styles.container}>
      {label ? (
        <Text variant="label" color={colors.textSecondary} style={styles.label}>
          {label}
        </Text>
      ) : null}

      <View style={[styles.field, { borderColor }]}>
        {leadingIcon ? <Icon name={leadingIcon} size={20} color={colors.textSecondary} /> : null}
        <TextInput
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, textVariants.body]}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          {...rest}
        />
        {success ? <Icon name="check-circle" size={20} color={colors.success} /> : null}
        {error ? <Icon name="alert-circle" size={20} color={colors.error} /> : null}
      </View>

      {error ? (
        <Text variant="caption" color={colors.error} style={styles.helper}>
          {error}
        </Text>
      ) : helperText ? (
        <Text variant="caption" color={colors.textSecondary} style={styles.helper}>
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    marginBottom: spacing[8],
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderRadius: radius.md,
    paddingHorizontal: spacing[16],
    height: 52,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    padding: 0,
  },
  helper: {
    marginTop: spacing[4],
  },
});
