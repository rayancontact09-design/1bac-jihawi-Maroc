import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export interface ScreenProps {
  children: React.ReactNode;
  edges?: Edge[];
  style?: ViewStyle;
  backgroundColor?: string;
  /** Adds standard horizontal screen padding. Off by default since headers/lists often manage their own. */
  padded?: boolean;
  /** Wraps content in a ScrollView. */
  scrollable?: boolean;
  /** Wraps content in a KeyboardAvoidingView so inputs stay visible above the keyboard. */
  avoidKeyboard?: boolean;
}

/**
 * Base screen wrapper: safe-area aware, consistent background, optional
 * padding/scrolling/keyboard-avoidance. Every route in app/ should render
 * its content inside a <Screen>.
 */
export function Screen({
  children,
  edges = ['top', 'left', 'right'],
  style,
  backgroundColor = colors.background,
  padded = false,
  scrollable = false,
  avoidKeyboard = true,
}: ScreenProps) {
  const content = scrollable ? (
    <ScrollView
      contentContainerStyle={padded && styles.padded}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.flex, padded && styles.padded]}>{children}</View>
  );

  return (
    <SafeAreaView edges={edges} style={[styles.container, { backgroundColor }, style]}>
      {avoidKeyboard ? (
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {content}
        </KeyboardAvoidingView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  padded: {
    paddingHorizontal: spacing[20],
  },
});
