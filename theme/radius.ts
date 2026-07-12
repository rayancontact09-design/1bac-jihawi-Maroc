/**
 * Border radius scale for the app's rounded, premium visual language.
 */
export const radius = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  '2xl': 32,
  full: 999,
} as const;

export type RadiusKey = keyof typeof radius;
