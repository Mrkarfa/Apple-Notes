/**
 * Application Settings Type Definitions
 */

import {AISettings} from './ai.types';

/**
 * Theme mode
 */
export type ThemeMode = 'light' | 'dark' | 'auto';

/**
 * App lock type
 */
export type AppLockType = 'none' | 'pin' | 'biometric' | 'both';

/**
 * Sort order for notes
 */
export type NoteSortOrder =
  | 'updated_desc'
  | 'updated_asc'
  | 'created_desc'
  | 'created_asc'
  | 'title_asc'
  | 'title_desc';

/**
 * Privacy settings
 */
export interface PrivacySettings {
  useEncryption: boolean;
  encryptionVersion: number;
  appLock: AppLockType;
  lockTimeout: number; // Minutes of inactivity before locking
  requireAuthForLockedNotes: boolean;
  hideNotePreviewsInList: boolean;
}

/**
 * Storage settings
 */
export interface StorageSettings {
  maxStorageBytes: number;
  autoDeleteAfterDays: number; // For "Recently Deleted"
  compactOnLaunch: boolean;
  backupPath?: string;
  lastBackupDate?: string;
}

/**
 * Appearance settings
 */
export interface AppearanceSettings {
  theme: ThemeMode;
  fontSize: 'small' | 'medium' | 'large' | 'extra_large';
  fontFamily?: string;
  lineHeight: number;
  showLineNumbers: boolean;
}

/**
 * Editor settings
 */
export interface EditorSettings {
  defaultFormat: 'html' | 'markdown';
  autosaveInterval: number; // Milliseconds
  spellCheck: boolean;
  autoCapitalize: boolean;
  autoCorrect: boolean;
  showToolbar: boolean;
}

/**
 * Notification settings
 */
export interface NotificationSettings {
  enabled: boolean;
  reminderSound: boolean;
  vibrate: boolean;
  showInLockScreen: boolean;
}

/**
 * Complete app settings
 */
export interface AppSettings {
  privacy: PrivacySettings;
  storage: StorageSettings;
  appearance: AppearanceSettings;
  editor: EditorSettings;
  notifications: NotificationSettings;
  ai: AISettings;
  defaultSortOrder: NoteSortOrder;
  showWelcomeOnLaunch: boolean;
  demoModeEnabled: boolean;
  debugLogsEnabled: boolean;
  version: number; // Settings schema version
}

/**
 * Permissions status
 */
export interface PermissionsStatus {
  storage: boolean;
  camera: boolean;
  microphone: boolean;
  notifications: boolean;
}

/**
 * User preference keys for quick access
 */
export enum PreferenceKey {
  THEME = 'theme',
  FONT_SIZE = 'fontSize',
  SORT_ORDER = 'sortOrder',
  APP_LOCK = 'appLock',
  AI_CONSENT = 'aiConsent',
  LAST_FOLDER = 'lastFolder',
  SHOW_ONBOARDING = 'showOnboarding',
}
