/**
 * Safe Storage Utilities
 *
 * Provides safe wrappers for sessionStorage/localStorage that handle:
 * - iOS Safari private browsing mode (throws QuotaExceededError)
 * - Storage unavailability
 * - Quota exceeded errors
 */

// Check if storage is available and working
export function isStorageAvailable(type: 'sessionStorage' | 'localStorage' = 'sessionStorage'): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    const storage = window[type];
    const testKey = '__storage_test__';
    storage.setItem(testKey, testKey);
    storage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
}

// In-memory fallback storage for when sessionStorage is unavailable
const memoryStorage: Map<string, string> = new Map();

/**
 * Safely get an item from sessionStorage
 * Falls back to memory storage if sessionStorage is unavailable
 */
export function safeGetItem(key: string): string | null {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      return window.sessionStorage.getItem(key);
    }
  } catch (e) {
    // Storage access failed (private browsing, etc.)
    console.warn(`sessionStorage.getItem failed for key "${key}":`, e);
  }

  // Fallback to memory storage
  return memoryStorage.get(key) || null;
}

/**
 * Safely set an item in sessionStorage
 * Falls back to memory storage if sessionStorage is unavailable
 * Returns true if successful, false otherwise
 */
export function safeSetItem(key: string, value: string): boolean {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(key, value);
      return true;
    }
  } catch (e) {
    // Storage access failed (private browsing, quota exceeded, etc.)
    console.warn(`sessionStorage.setItem failed for key "${key}":`, e);
  }

  // Fallback to memory storage
  try {
    memoryStorage.set(key, value);
    return true;
  } catch (e) {
    console.error('Memory storage also failed:', e);
    return false;
  }
}

/**
 * Safely remove an item from sessionStorage
 */
export function safeRemoveItem(key: string): void {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.removeItem(key);
    }
  } catch (e) {
    // Ignore errors when removing
  }

  // Also remove from memory storage
  memoryStorage.delete(key);
}

/**
 * Safely clear all items from sessionStorage
 */
export function safeClear(): void {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.clear();
    }
  } catch (e) {
    // Ignore errors when clearing
  }

  // Also clear memory storage
  memoryStorage.clear();
}

/**
 * Check if we're in private/incognito browsing mode
 * This is a heuristic check, not 100% reliable
 */
export function isPrivateBrowsing(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  // Check if storage is available
  if (!isStorageAvailable('sessionStorage')) {
    return true;
  }

  // Additional check for Safari private mode
  try {
    const testKey = '__private_test__';
    window.sessionStorage.setItem(testKey, '1');
    window.sessionStorage.removeItem(testKey);
    return false;
  } catch (e) {
    return true;
  }
}

/**
 * Get storage mode info for debugging
 */
export function getStorageMode(): 'native' | 'memory' | 'unavailable' {
  if (typeof window === 'undefined') {
    return 'unavailable';
  }

  if (isStorageAvailable('sessionStorage')) {
    return 'native';
  }

  return 'memory';
}
