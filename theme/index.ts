import { colors } from './colors';
import { radius } from './radius';
import { shadows } from './shadows';
import { spacing } from './spacing';
import { textVariants } from './typography';

export { colors, palette, subjectColors, statusTints } from './colors';
export type { Colors } from './colors';

export { fontFamily, fontsToLoad } from './fonts';

export { fontSize, lineHeight, textVariants } from './typography';
export type { TextVariant } from './typography';

export { spacing } from './spacing';
export type { SpacingKey } from './spacing';

export { radius } from './radius';
export type { RadiusKey } from './radius';

export { shadows } from './shadows';
export type { ShadowKey } from './shadows';

/**
 * Aggregated theme object. Consume via the `useTheme()` hook rather than
 * importing this directly, so screens/components stay ready for a future
 * dark-mode theme switch.
 */
export const theme = {
  colors,
  spacing,
  radius,
  shadows,
  text: textVariants,
} as const;

export type Theme = typeof theme;
