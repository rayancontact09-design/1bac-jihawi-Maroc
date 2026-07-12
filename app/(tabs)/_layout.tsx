import { Tabs } from 'expo-router';

import { FloatingTabBar } from '@/navigation/components/FloatingTabBar';
import { tabConfig } from '@/navigation/tabConfig';

/**
 * Bottom tab bar. Screens are rendered from `tabConfig` (one place to add
 * or reorder tabs) instead of one hardcoded `Tabs.Screen` per entry.
 * Visuals are fully delegated to `FloatingTabBar` — this file only wires
 * up routes, it doesn't style anything.
 */
export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <FloatingTabBar {...props} />} screenOptions={{ headerShown: false }}>
      {tabConfig.map((tab) => (
        <Tabs.Screen key={tab.name} name={tab.name} options={{ title: tab.label }} />
      ))}
    </Tabs>
  );
}
