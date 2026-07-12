import { useCallback } from 'react';
import { Alert } from 'react-native';

/**
 * Temporary tap handler for Home screen cards until real navigation/content
 * exists. Returns a function you can pass straight to `onPress`.
 */
export function usePlaceholderAction() {
  return useCallback((label: string) => {
    Alert.alert(label, 'Bientôt disponible.');
  }, []);
}
