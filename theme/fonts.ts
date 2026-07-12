import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Poppins_600SemiBold } from '@expo-google-fonts/poppins/600SemiBold';
import { Poppins_700Bold } from '@expo-google-fonts/poppins/700Bold';

/**
 * Font assets to load via `useFonts()` at app startup. Imported from each
 * weight's own subpath (not the package barrel) so Metro only bundles the
 * ~5 font files we actually use instead of all 18 weights per family.
 *
 * Poppins drives headings/display for a distinctive, premium look; Inter
 * drives body copy for maximum readability at small sizes.
 */
export const fontsToLoad = {
  Poppins_600SemiBold,
  Poppins_700Bold,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
};

export const fontFamily = {
  displayBold: 'Poppins_700Bold',
  headingSemiBold: 'Poppins_600SemiBold',
  bodyRegular: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
} as const;
