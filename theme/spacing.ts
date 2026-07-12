/**
 * Spacing scale. Keyed by its own pixel value (`spacing[16]`) so the scale
 * is self-documenting — no need to cross-reference a semantic name like
 * "lg" against a pixel value.
 */
export const spacing = {
  4: 4,
  8: 8,
  12: 12,
  16: 16,
  20: 20,
  24: 24,
  32: 32,
  40: 40,
  48: 48,
  64: 64,
} as const;

export type SpacingKey = keyof typeof spacing;
