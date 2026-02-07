// AsyncStorage helper functions for persisting picks data

import AsyncStorage from '@react-native-async-storage/async-storage';

const PICKS_KEY = '@lock_it_in_picks_v2';
const SETTINGS_KEY = '@lock_it_in_settings';

/**
 * Save picks array to storage
 */
export const savePicks = async (picks) => {
  try {
    const jsonValue = JSON.stringify(picks);
    await AsyncStorage.setItem(PICKS_KEY, jsonValue);
    return true;
  } catch (error) {
    console.error('Error saving picks:', error);
    return false;
  }
};

/**
 * Load picks from storage
 */
export const loadPicks = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(PICKS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error loading picks:', error);
    return [];
  }
};

/**
 * Clear all picks (for testing/reset)
 */
export const clearPicks = async () => {
  try {
    await AsyncStorage.removeItem(PICKS_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing picks:', error);
    return false;
  }
};

/**
 * Save user settings
 */
export const saveSettings = async (settings) => {
  try {
    const jsonValue = JSON.stringify(settings);
    await AsyncStorage.setItem(SETTINGS_KEY, jsonValue);
    return true;
  } catch (error) {
    console.error('Error saving settings:', error);
    return false;
  }
};

/**
 * Load user settings
 */
export const loadSettings = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(SETTINGS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : {};
  } catch (error) {
    console.error('Error loading settings:', error);
    return {};
  }
};
