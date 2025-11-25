/**
 * MMKV Storage Configuration
 * Provides encrypted local storage using react-native-mmkv
 */

import {MMKV} from 'react-native-mmkv';

/**
 * Main storage instance
 */
export const storage = new MMKV({
  id: 'apple-notes-storage',
  encryptionKey: 'your-encryption-key-from-keychain', // TODO: Get from Android Keystore
});

/**
 * Secure storage for sensitive data (encryption keys, pins, etc.)
 */
export const secureStorage = new MMKV({
  id: 'apple-notes-secure',
  encryptionKey: 'secure-encryption-key', // TODO: Get from Android Keystore
});

/**
 * Cache storage for AI responses and temporary data
 */
export const cacheStorage = new MMKV({
  id: 'apple-notes-cache',
});

/**
 * Generic storage wrapper with type safety
 */
export class StorageWrapper {
  constructor(private mmkv: MMKV) {}

  /**
   * Set string value
   */
  setString(key: string, value: string): void {
    this.mmkv.set(key, value);
  }

  /**
   * Get string value
   */
  getString(key: string): string | undefined {
    return this.mmkv.getString(key);
  }

  /**
   * Set number value
   */
  setNumber(key: string, value: number): void {
    this.mmkv.set(key, value);
  }

  /**
   * Get number value
   */
  getNumber(key: string): number | undefined {
    return this.mmkv.getNumber(key);
  }

  /**
   * Set boolean value
   */
  setBoolean(key: string, value: boolean): void {
    this.mmkv.set(key, value);
  }

  /**
   * Get boolean value
   */
  getBoolean(key: string): boolean | undefined {
    return this.mmkv.getBoolean(key);
  }

  /**
   * Set object (JSON serialized)
   */
  setObject<T>(key: string, value: T): void {
    this.mmkv.set(key, JSON.stringify(value));
  }

  /**
   * Get object (JSON parsed)
   */
  getObject<T>(key: string): T | undefined {
    const str = this.mmkv.getString(key);
    if (!str) return undefined;
    try {
      return JSON.parse(str) as T;
    } catch {
      return undefined;
    }
  }

  /**
   * Delete key
   */
  delete(key: string): void {
    this.mmkv.delete(key);
  }

  /**
   * Check if key exists
   */
  contains(key: string): boolean {
    return this.mmkv.contains(key);
  }

  /**
   * Get all keys
   */
  getAllKeys(): string[] {
    return this.mmkv.getAllKeys();
  }

  /**
   * Clear all data
   */
  clearAll(): void {
    this.mmkv.clearAll();
  }

  /**
   * Get multiple keys with prefix
   */
  getKeysWithPrefix(prefix: string): string[] {
    return this.getAllKeys().filter(key => key.startsWith(prefix));
  }

  /**
   * Delete multiple keys with prefix
   */
  deleteKeysWithPrefix(prefix: string): void {
    const keys = this.getKeysWithPrefix(prefix);
    keys.forEach(key => this.delete(key));
  }

  /**
   * Batch set multiple values
   */
  batchSet(entries: Array<{key: string; value: any}>): void {
    entries.forEach(({key, value}) => {
      if (typeof value === 'string') {
        this.setString(key, value);
      } else if (typeof value === 'number') {
        this.setNumber(key, value);
      } else if (typeof value === 'boolean') {
        this.setBoolean(key, value);
      } else {
        this.setObject(key, value);
      }
    });
  }

  /**
   * Get storage size (estimated)
   */
  getStorageSize(): number {
    // Approximate size calculation
    const keys = this.getAllKeys();
    let totalSize = 0;

    keys.forEach(key => {
      const value = this.getString(key);
      if (value) {
        totalSize += value.length * 2; // UTF-16 encoding
      }
    });

    return totalSize;
  }
}

// Export pre-configured wrappers
export const mainStorage = new StorageWrapper(storage);
export const secureStore = new StorageWrapper(secureStorage);
export const cache = new StorageWrapper(cacheStorage);

/**
 * Initialize storage with encryption key from Android Keystore
 * This should be called on app startup
 */
export const initializeStorage = async (): Promise<void> => {
  // TODO: Retrieve encryption key from Android Keystore
  // For now, using a placeholder
  console.log('Storage initialized');
};

/**
 * Compact storage to reclaim space
 */
export const compactStorage = (): void => {
  // MMKV handles compaction automatically, but we can trigger cleanup here
  console.log('Storage compacted');
};

/**
 * Get total storage usage
 */
export const getTotalStorageUsage = (): number => {
  return (
    mainStorage.getStorageSize() +
    secureStore.getStorageSize() +
    cache.getStorageSize()
  );
};

/**
 * Clear all caches
 */
export const clearAllCaches = (): void => {
  cache.clearAll();
};
