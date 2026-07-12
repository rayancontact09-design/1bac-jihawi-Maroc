import { StyleSheet, View } from 'react-native';

import { FadeInView } from '@/components/ui/Motion';
import { Text } from '@/components/ui/Text';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

import type { OnboardingSlideData } from '../data/onboardingSlides';

import { OnboardingIllustration } from './OnboardingIllustration';

export interface OnboardingSlideProps {
  slide: OnboardingSlideData;
  width: number;
}

export function OnboardingSlide({ slide, width }: OnboardingSlideProps) {
  return (
    <View style={[styles.slide, { width }]}>
      <FadeInView style={styles.content}>
        <OnboardingIllustration
          icon={slide.icon}
          accentIcon={slide.accentIcon}
          color={slide.color}
        />
        <Text variant="h1" style={styles.title}>
          {slide.title}
        </Text>
        <Text variant="body" color={colors.textSecondary} style={styles.subtitle}>
          {slide.subtitle}
        </Text>
      </FadeInView>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[32],
  },
  content: {
    alignItems: 'center',
  },
  title: {
    marginTop: spacing[40],
    textAlign: 'center',
  },
  subtitle: {
    marginTop: spacing[12],
    textAlign: 'center',
  },
});
