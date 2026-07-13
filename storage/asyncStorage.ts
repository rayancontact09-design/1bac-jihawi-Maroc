import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Typed, namespaced wrapper around AsyncStorage. Every key used in the app
 * should be declared in `StorageKey` so we never touch raw string keys at
 * call sites and can rename storage keys in one place.
 */
export const StorageKey = {
  hasOnboarded: 'jihawi:hasOnboarded',
  settings: 'jihawi:settings',
  favorites: 'jihawi:favorites',
} as const;

export type StorageKeyName = (typeof StorageKey)[keyof typeof StorageKey];

export async function getItem<T>(key: StorageKeyName): Promise<T | null> {
  const raw = await AsyncStorage.getItem(key);
  if (raw === null) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function setItem<T>(key: StorageKeyName, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function removeItem(key: StorageKeyName): Promise<void> {
  await AsyncStorage.removeItem(key);
}
