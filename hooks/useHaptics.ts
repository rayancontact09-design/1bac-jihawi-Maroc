import * as Haptics from 'expo-haptics';
import { useCallback } from 'react';

/**
 * Thin wrapper around expo-haptics so components call `haptics.tap()`
 * instead of importing expo-haptics directly — keeps the door open for a
 * global "reduce haptics" setting later.
 */
export function useHaptics() {
  const tap = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, []);

  const success = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  const selection = useCallback(() => {
    Haptics.selectionAsync();
  }, []);

  return { tap, success, selection };
}
