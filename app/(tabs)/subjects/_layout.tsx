import { Stack } from 'expo-router';

/**
 * Nested stack for the Subjects tab: the subjects grid plus the
 * per-subject detail flow. Kept separate from the root stack so pushing a
 * subject only animates within this tab and the bottom tab bar stays put.
 */
export default function SubjectsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="[subjectId]" />
    </Stack>
  );
}
