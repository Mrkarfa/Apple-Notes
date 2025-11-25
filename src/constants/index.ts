/**
 * Application Constants
 * Centralized configuration values used throughout the app
 */

/**
 * Storage keys for MMKV
 */
export const STORAGE_KEYS = {
  // Notes
  NOTE_METADATA_PREFIX: 'note_meta_',
  NOTE_CONTENT_PREFIX: 'note_content_',
  NOTE_IDS: 'all_note_ids',
  
  // Organization
  FOLDERS: 'folders',
  TAGS: 'tags',
  SMART_FOLDERS: 'smart_folders',
  
  // Settings
  SETTINGS: 'app_settings',
  PREFERENCES: 'user_preferences',
  PERMISSIONS: 'permissions_status',
  
  // AI
  AI_CONSENT: 'ai_consent',
  AI_ACTIVITY_LOG: 'ai_activity_log',
  AI_CACHE: 'ai_cache_',
  AI_EMBEDDINGS: 'ai_embeddings',
  
  // Security
  ENCRYPTION_KEY: 'encryption_key',
  APP_LOCK_PIN: 'app_lock_pin',
  BIOMETRIC_ENABLED: 'biometric_enabled',
  
  // Search
  SEARCH_INDEX: 'search_index',
  RECENT_SEARCHES: 'recent_searches',
} as const;

/**
 * File system paths
 */
export const FILE_PATHS = {
  ATTACHMENTS: 'attachments',
  SKETCHES: 'sketches',
  REVISIONS: 'revisions',
  EXPORTS: 'exports',
  BACKUPS: 'backups',
  THUMBNAILS: 'thumbnails',
  TEMP: 'temp',
} as const;

/**
 * Storage limits
 */
export const STORAGE_LIMITS = {
  MAX_NOTE_SIZE_BYTES: 10 * 1024 * 1024, // 10MB per note
  MAX_ATTACHMENT_SIZE_BYTES: 100 * 1024 * 1024, // 100MB per attachment
  MAX_ATTACHMENTS_PER_NOTE: 50,
  MAX_REVISIONS_PER_NOTE: 100,
  WARNING_THRESHOLD_BYTES: 500 * 1024 * 1024, // Warn at 500MB
} as const;

/**
 * AI configuration
 */
export const AI_CONFIG = {
  DEFAULT_RATE_LIMIT: 5, // Requests per minute
  DEFAULT_TIMEOUT: 30000, // 30 seconds
  CACHE_TTL_HOURS: 24,
  MAX_PROMPT_LENGTH: 30000, // Characters
  MAX_CONTEXT_NOTES: 10,
  EMBEDDING_DIMENSIONS: 768, // Gemini embedding dimensions
  SIMILARITY_THRESHOLD: 0.7,
} as const;

/**
 * Editor configuration
 */
export const EDITOR_CONFIG = {
  AUTOSAVE_DEBOUNCE: 500, // Milliseconds
  UNDO_STACK_SIZE: 50,
  DEFAULT_FONT_SIZE: 16,
  MIN_FONT_SIZE: 12,
  MAX_FONT_SIZE: 24,
} as const;

/**
 * Deletion configuration
 */
export const DELETION_CONFIG = {
  SOFT_DELETE_DAYS: 30, // Days before permanent deletion
  PURGE_CHECK_INTERVAL: 24 * 60 * 60 * 1000, // 24 hours in ms
} as const;

/**
 * Performance targets
 */
export const PERFORMANCE_TARGETS = {
  NOTE_LIST_LOAD_MS: 300,
  EDITOR_OPEN_MS: 200,
  SEARCH_RESPONSE_MS: 300,
  THUMBNAIL_GENERATION_MS: 1000,
} as const;

/**
 * Gemini model names
 */
export const GEMINI_MODELS = {
  FLASH: 'gemini-1.5-flash-latest',
  PRO: 'gemini-1.5-pro-latest',
  EMBEDDING: 'text-embedding-004',
} as const;

/**
 * Export formats
 */
export const EXPORT_FORMATS = {
  JSON: 'json',
  MARKDOWN: 'markdown',
  PDF: 'pdf',
} as const;

/**
 * Default settings values
 */
export const DEFAULT_SETTINGS = {
  THEME: 'auto' as const,
  FONT_SIZE: 'medium' as const,
  SORT_ORDER: 'updated_desc' as const,
  AUTOSAVE_INTERVAL: 500,
  LOCK_TIMEOUT: 5, // Minutes
  AUTO_DELETE_DAYS: 30,
  ENABLE_SPELL_CHECK: true,
  ENABLE_NOTIFICATIONS: true,
} as const;

/**
 * Animation durations (ms)
 */
export const ANIMATION_DURATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
} as const;

/**
 * Error messages
 */
export const ERROR_MESSAGES = {
  STORAGE_FULL: 'Storage is full. Please delete some notes or attachments.',
  PERMISSION_DENIED: 'Permission denied. Please grant access in settings.',
  NOTE_NOT_FOUND: 'Note not found.',
  EXPORT_FAILED: 'Failed to export notes. Please try again.',
  IMPORT_FAILED: 'Failed to import notes. Please check the file format.',
  AI_REQUEST_FAILED: 'AI request failed. Please check your connection.',
  BIOMETRIC_FAILED: 'Biometric authentication failed.',
  INVALID_PIN: 'Invalid PIN. Please try again.',
} as const;

/**
 * Success messages
 */
export const SUCCESS_MESSAGES = {
  NOTE_CREATED: 'Note created successfully',
  NOTE_UPDATED: 'Note updated successfully',
  NOTE_DELETED: 'Note moved to Recently Deleted',
  NOTE_RESTORED: 'Note restored successfully',
  EXPORT_SUCCESS: 'Export completed successfully',
  IMPORT_SUCCESS: 'Import completed successfully',
  BACKUP_SUCCESS: 'Backup created successfully',
} as const;

/**
 * Regex patterns
 */
export const PATTERNS = {
  URL: /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/gi,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  HASHTAG: /#[a-zA-Z0-9_]+/g,
} as const;

/**
 * Supported MIME types
 */
export const MIME_TYPES = {
  IMAGES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  VIDEOS: ['video/mp4', 'video/quicktime', 'video/webm'],
  AUDIO: ['audio/mpeg', 'audio/mp4', 'audio/wav', 'audio/aac'],
  DOCUMENTS: ['application/pdf'],
} as const;
