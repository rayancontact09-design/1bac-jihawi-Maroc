/**
 * Core color palette. Single source of truth for every color used in the app.
 * Keep this flat and semantic — components should reference `colors.primary`,
 * never a raw hex value. Light theme only for now.
 */
export const palette = {
  primary: '#1E88E5',
  primaryLight: '#42A5F5',
  primaryDark: '#1565C0',
  accent: '#00B0FF',

  background: '#F5F8FC',
  surface: '#FFFFFF',
  surfaceAlt: '#EEF3FA',

  textPrimary: '#111827',
  textSecondary: '#6B7280',
  textInverse: '#FFFFFF',

  border: '#E5E7EB',

  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',

  overlay: 'rgba(17, 24, 39, 0.45)',
  transparent: 'transparent',
} as const;

/**
 * Per-subject accent colors used across the Subjects tab and subject
 * detail screens. Kept separate from the core palette since these are
 * decorative, not semantic.
 */
export const subjectColors = {
  francais: '#1E88E5',
  arabe: '#00B0FF',
  islamique: '#22C55E',
  social: '#F59E0B',
} as const;

/**
 * Premium per-subject accents (blue / emerald / purple / orange) used by
 * the Home screen's subject cards and the Subject Detail hero/cards.
 * Intentionally separate from `subjectColors` so this palette can evolve
 * without affecting the plain Subjects tab grid.
 */
export const homeSubjectAccents = {
  francais: '#1E88E5',
  arabe: '#10B981',
  islamique: '#8B5CF6',
  social: '#F59E0B',
} as const;

/**
 * Darker end-stop for each `homeSubjectAccents` color, used to gradient
 * the Subject Detail hero (accent → deeper shade of itself).
 */
export const homeSubjectAccentsDark = {
  francais: '#1565C0',
  arabe: '#047857',
  islamique: '#6D28D9',
  social: '#B45309',
} as const;

/** Soft tint backgrounds for status colors — used by Badge/Input states. */
export const statusTints = {
  success: '#E7F9EF',
  warning: '#FEF3E2',
  error: '#FDEDED',
  info: '#E7F2FE',
} as const;

export const colors = {
  ...palette,
  subject: subjectColors,
  homeSubject: homeSubjectAccents,
  homeSubjectDark: homeSubjectAccentsDark,
  tint: statusTints,
};

export type Colors = typeof colors;
