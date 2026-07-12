import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FadeInView, SlideInView } from '@/components/ui/Motion';
import { Screen } from '@/components/ui/Screen';
import { routes } from '@/navigation/routes';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

import { FloatingSearchBar } from './components/FloatingSearchBar';
import { HeroSection } from './components/HeroSection';
import { QuickAccessSection } from './components/QuickAccessSection';
import { SubjectsSection } from './components/SubjectsSection';
import { usePlaceholderAction } from './hooks/usePlaceholderAction';

/**
 * Home ("Accueil") — premium redesign. Hero banner, floating search,
 * luxurious subject cards and quick-access shortcuts. Settings and
 * subject taps use real navigation (already built); Quick Access items
 * have no destination yet, so they fall back to a placeholder action.
 */
export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const triggerPlaceholder = usePlaceholderAction();

  return (
    <Screen edges={['top', 'left', 'right']} avoidKeyboard={false}>
      <View style={styles.flex}>
        <LinearGradient
          colors={[colors.background, colors.surface]}
          style={StyleSheet.absoluteFill}
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + spacing[48] }}
        >
          <FadeInView>
            <HeroSection onSettingsPress={() => router.push(routes.settings)} />
          </FadeInView>

          <SlideInView delay={80}>
            <FloatingSearchBar />
          </SlideInView>

          <SlideInView delay={160}>
            <SubjectsSection />
          </SlideInView>

          <SlideInView delay={240}>
            <QuickAccessSection onItemPress={(id) => triggerPlaceholder(id)} />
          </SlideInView>
        </ScrollView>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});
