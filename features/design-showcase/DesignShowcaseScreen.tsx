import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Badge, type BadgeVariant } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CategoryCard } from '@/components/ui/CategoryCard';
import { Chip } from '@/components/ui/Chip';
import { Divider } from '@/components/ui/Divider';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Input } from '@/components/ui/Input';
import { FadeInView, ScaleInView, SlideInView } from '@/components/ui/Motion';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';
import type { TextVariant } from '@/theme/typography';

const COLOR_SWATCHES: { label: string; value: string }[] = [
  { label: 'Primary', value: colors.primary },
  { label: 'Primary Light', value: colors.primaryLight },
  { label: 'Accent', value: colors.accent },
  { label: 'Background', value: colors.background },
  { label: 'Surface', value: colors.surface },
  { label: 'Text Primary', value: colors.textPrimary },
  { label: 'Text Secondary', value: colors.textSecondary },
  { label: 'Border', value: colors.border },
  { label: 'Success', value: colors.success },
  { label: 'Warning', value: colors.warning },
  { label: 'Error', value: colors.error },
];

const TYPE_SAMPLES: { variant: TextVariant; label: string }[] = [
  { variant: 'display', label: 'Display' },
  { variant: 'h1', label: 'H1' },
  { variant: 'h2', label: 'H2' },
  { variant: 'h3', label: 'H3' },
  { variant: 'title', label: 'Title' },
  { variant: 'subtitle', label: 'Subtitle' },
  { variant: 'body', label: 'Body' },
  { variant: 'caption', label: 'Caption' },
  { variant: 'button', label: 'Button' },
];

const BADGE_VARIANTS: BadgeVariant[] = ['success', 'warning', 'error', 'info'];

const CHIP_OPTIONS = ['Tout', 'Cours', 'Résumés', 'Quiz', 'Examens'];

const ICON_SAMPLES: IconName[] = [
  'home',
  'book',
  'languages',
  'moon',
  'globe',
  'settings',
  'bell',
  'star',
  'search',
];

export function DesignShowcaseScreen() {
  const [selectedChip, setSelectedChip] = useState(CHIP_OPTIONS[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [motionKey, setMotionKey] = useState(0);

  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1800);
  };

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text variant="h1" style={styles.pageTitle}>
          Design Showcase
        </Text>
        <Text variant="body" color={colors.textSecondary} style={styles.pageSubtitle}>
          Every design-system component in one place, for visual QA.
        </Text>

        <Section title="Colors">
          <View style={styles.swatchGrid}>
            {COLOR_SWATCHES.map((swatch) => (
              <View key={swatch.label} style={styles.swatchItem}>
                <View style={[styles.swatch, { backgroundColor: swatch.value }]} />
                <Text variant="caption" color={colors.textSecondary}>
                  {swatch.label}
                </Text>
              </View>
            ))}
          </View>
        </Section>

        <Section title="Typography">
          {TYPE_SAMPLES.map((sample) => (
            <Text key={sample.variant} variant={sample.variant} style={styles.typeSample}>
              {sample.label} — Réussis ton examen
            </Text>
          ))}
        </Section>

        <Section title="Buttons">
          <View style={styles.stackGap}>
            <Button label="Primary" variant="primary" onPress={() => {}} />
            <Button label="Secondary" variant="secondary" onPress={() => {}} />
            <Button label="Outlined" variant="outline" onPress={() => {}} />
            <Button label="Ghost" variant="ghost" onPress={() => {}} />
            <Button label="Disabled" variant="primary" disabled onPress={() => {}} />
            <Button
              label={isLoading ? 'Chargement…' : 'Simuler le chargement'}
              variant="primary"
              loading={isLoading}
              onPress={simulateLoading}
            />
            <Button
              label="Avec icône"
              variant="primary"
              leadingIcon="star"
              trailingIcon="chevron-right"
              onPress={() => {}}
            />
          </View>
        </Section>

        <Section title="Cards">
          <View style={styles.stackGap}>
            <Card variant="default">
              <Text variant="title">Default Card</Text>
              <Text variant="body" color={colors.textSecondary}>
                Bordered surface with a soft shadow.
              </Text>
            </Card>
            <Card variant="elevated">
              <Text variant="title">Elevated Card</Text>
              <Text variant="body" color={colors.textSecondary}>
                Borderless surface with a stronger shadow.
              </Text>
            </Card>
            <Card variant="clickable" onPress={() => {}}>
              <Text variant="title">Clickable Card</Text>
              <Text variant="body" color={colors.textSecondary}>
                Press me — animates on touch.
              </Text>
            </Card>
          </View>
          <View style={styles.categoryRow}>
            <CategoryCard
              icon="book-open"
              title="Français"
              subtitle="Category Card"
              color={colors.primary}
              style={styles.categoryCard}
            />
            <CategoryCard
              icon="languages"
              title="العربية"
              subtitle="Category Card"
              color={colors.accent}
              style={styles.categoryCard}
            />
          </View>
        </Section>

        <Section title="Inputs">
          <View style={styles.stackGap}>
            <Input
              label="Nom complet"
              placeholder="Entrez votre nom"
              leadingIcon="search"
              value={inputValue}
              onChangeText={setInputValue}
              helperText="Ceci est un texte d'aide."
            />
            <Input label="Email" placeholder="Adresse email" error="Adresse email invalide." />
            <Input
              label="Nom d'utilisateur"
              placeholder="Choisissez un pseudo"
              success
              helperText="Disponible !"
            />
          </View>
        </Section>

        <Section title="Chips">
          <View style={styles.chipRow}>
            {CHIP_OPTIONS.map((option) => (
              <Chip
                key={option}
                label={option}
                selected={selectedChip === option}
                onPress={() => setSelectedChip(option)}
              />
            ))}
          </View>
        </Section>

        <Section title="Badges">
          <View style={styles.chipRow}>
            {BADGE_VARIANTS.map((variant) => (
              <Badge key={variant} label={variant} variant={variant} />
            ))}
          </View>
        </Section>

        <Section title="Dividers">
          <Divider orientation="horizontal" />
          <View style={styles.dividerRow}>
            <Text variant="body">Gauche</Text>
            <Divider orientation="vertical" />
            <Text variant="body">Droite</Text>
          </View>
        </Section>

        <Section title="Icons">
          <View style={styles.iconGrid}>
            {ICON_SAMPLES.map((name) => (
              <View key={name} style={styles.iconItem}>
                <Icon name={name} size={22} color={colors.primary} />
                <Text variant="caption" color={colors.textSecondary}>
                  {name}
                </Text>
              </View>
            ))}
          </View>
        </Section>

        <Section title="Animations">
          <Button
            label="Rejouer les animations"
            variant="outline"
            leadingIcon="star"
            onPress={() => setMotionKey((key) => key + 1)}
          />
          <View style={styles.stackGap} key={motionKey}>
            <FadeInView>
              <MotionBox label="Fade" />
            </FadeInView>
            <SlideInView delay={100}>
              <MotionBox label="Slide" />
            </SlideInView>
            <ScaleInView delay={200}>
              <MotionBox label="Scale" />
            </ScaleInView>
          </View>
        </Section>
      </ScrollView>
    </Screen>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text variant="h3" style={styles.sectionTitle}>
        {title}
      </Text>
      {children}
    </View>
  );
}

function MotionBox({ label }: { label: string }) {
  return (
    <View style={styles.motionBox}>
      <Text variant="bodyMedium" color={colors.textInverse}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[64],
  },
  pageTitle: {
    marginTop: spacing[12],
  },
  pageSubtitle: {
    marginTop: spacing[4],
    marginBottom: spacing[8],
  },
  section: {
    marginTop: spacing[32],
  },
  sectionTitle: {
    marginBottom: spacing[16],
  },
  swatchGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[16],
  },
  swatchItem: {
    width: 84,
    alignItems: 'center',
    gap: spacing[8],
  },
  swatch: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  typeSample: {
    marginBottom: spacing[12],
  },
  stackGap: {
    gap: spacing[12],
  },
  categoryRow: {
    flexDirection: 'row',
    gap: spacing[16],
    marginTop: spacing[16],
  },
  categoryCard: {
    flexBasis: '47%',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[12],
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 32,
    marginTop: spacing[16],
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[20],
  },
  iconItem: {
    alignItems: 'center',
    gap: spacing[8],
    width: 72,
  },
  motionBox: {
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
