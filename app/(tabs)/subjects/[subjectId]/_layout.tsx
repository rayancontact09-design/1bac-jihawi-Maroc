import { Stack } from 'expo-router';

/** The master subject detail page plus one dynamic route per content type. */
export default function SubjectDetailLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="[feature]" />
    </Stack>
  );
}
