import { fontFamily } from './fonts';

export const fontSize = {
  display: 34,
  h1: 28,
  h2: 24,
  h3: 20,
  title: 18,
  subtitle: 16,
  body: 16,
  caption: 13,
  label: 12,
  button: 16,
} as const;

export const lineHeight = {
  display: 42,
  h1: 36,
  h2: 32,
  h3: 28,
  title: 26,
  subtitle: 24,
  body: 24,
  caption: 18,
  label: 16,
  button: 22,
} as const;

/**
 * Pre-composed text styles for every role in the design system. Prefer
 * these over assembling fontSize/lineHeight/family ad hoc in components —
 * `<Text variant="h2">` instead of manual styling.
 */
export const textVariants = {
  display: {
    fontFamily: fontFamily.displayBold,
    fontSize: fontSize.display,
    lineHeight: lineHeight.display,
  },
  h1: {
    fontFamily: fontFamily.displayBold,
    fontSize: fontSize.h1,
    lineHeight: lineHeight.h1,
  },
  h2: {
    fontFamily: fontFamily.headingSemiBold,
    fontSize: fontSize.h2,
    lineHeight: lineHeight.h2,
  },
  h3: {
    fontFamily: fontFamily.headingSemiBold,
    fontSize: fontSize.h3,
    lineHeight: lineHeight.h3,
  },
  title: {
    fontFamily: fontFamily.headingSemiBold,
    fontSize: fontSize.title,
    lineHeight: lineHeight.title,
  },
  subtitle: {
    fontFamily: fontFamily.bodyMedium,
    fontSize: fontSize.subtitle,
    lineHeight: lineHeight.subtitle,
  },
  body: {
    fontFamily: fontFamily.bodyRegular,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
  },
  bodyMedium: {
    fontFamily: fontFamily.bodyMedium,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
  },
  caption: {
    fontFamily: fontFamily.bodyRegular,
    fontSize: fontSize.caption,
    lineHeight: lineHeight.caption,
  },
  label: {
    fontFamily: fontFamily.bodyMedium,
    fontSize: fontSize.label,
    lineHeight: lineHeight.label,
  },
  button: {
    fontFamily: fontFamily.bodySemiBold,
    fontSize: fontSize.button,
    lineHeight: lineHeight.button,
  },
} as const;

export type TextVariant = keyof typeof textVariants;

export { fontFamily };
