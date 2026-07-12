import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { colors } from '@/theme/colors';
import { textVariants, type TextVariant } from '@/theme/typography';

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: string;
}

export function Text({ variant = 'body', color = colors.textPrimary, style, ...rest }: TextProps) {
  return <RNText style={[textVariants[variant], { color }, style]} {...rest} />;
}
