import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  USER: '@learning_app_user',
  FAVORITES: '@learning_app_favorites',
  SETTINGS: '@learning_app_settings',
};

export async function saveUser(user) {
  await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

export async function getUser() {
  const value = await AsyncStorage.getItem(STORAGE_KEYS.USER);
  return value ? JSON.parse(value) : null;
}

export async function saveFavorites(items) {
  await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(items));
}

export async function getFavorites() {
  const value = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);
  return value ? JSON.parse(value) : [];
}

export async function saveSettings(settings) {
  await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

export async function getSettings() {
  const value = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
  return value ? JSON.parse(value) : { notifications: true, darkMode: false };
}

export async function getStorageSnapshot() {
  const keys = Object.values(STORAGE_KEYS);
  const pairs = await AsyncStorage.multiGet(keys);
  return Object.fromEntries(pairs.map(([key, value]) => [key, value]));
}
