import { Platform } from 'react-native';
import type { ViewStyle } from 'react-native';

/**
 * Soft, premium elevation presets. iOS/web use shadow* props, Android uses
 * `elevation` (plus a matching shadowColor so it looks right if the app
 * ever renders shadows on iOS-style surfaces too).
 */
const createShadow = (elevation: number, opacity: number, radiusPx: number): ViewStyle =>
  Platform.select<ViewStyle>({
    android: { elevation },
    ios: {
      shadowColor: '#0B1220',
      shadowOffset: { width: 0, height: elevation / 2 },
      shadowOpacity: opacity,
      shadowRadius: radiusPx,
    },
    default: {
      shadowColor: '#0B1220',
      shadowOffset: { width: 0, height: elevation / 2 },
      shadowOpacity: opacity,
      shadowRadius: radiusPx,
    },
  }) as ViewStyle;

export const shadows = {
  none: {},
  small: createShadow(2, 0.06, 6),
  medium: createShadow(6, 0.09, 12),
  large: createShadow(12, 0.12, 24),
} as const;

export type ShadowKey = keyof typeof shadows;
