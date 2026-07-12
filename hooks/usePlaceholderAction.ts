import { useCallback } from 'react';
import { Alert } from 'react-native';

/**
 * Temporary tap handler for actions that don't have real functionality
 * yet (settings items, favorites CTA, etc). Returns a function you can
 * pass straight to `onPress`.
 */
export function usePlaceholderAction() {
  return useCallback((label: string) => {
    Alert.alert(label, 'Bientôt disponible.');
  }, []);
}
