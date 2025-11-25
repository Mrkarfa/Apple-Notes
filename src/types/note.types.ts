/**
 * Core Note Type Definitions
 * Defines the data models for notes, attachments, and related entities
 */

export type UUID = string;

/**
 * Note metadata stored in MMKV for fast indexing and listing
 */
export interface NoteMetadata {
  id: UUID;
  title: string;
  createdAt: string; // ISO 8601 format
  updatedAt: string; // ISO 8601 format
  pinned?: boolean;
  archived?: boolean;
  folderId?: UUID | null;
  tagIds: UUID[];
  locked?: boolean;
  encryptionVersion?: number;
  version: number; // Incremented on each edit
  deletedAt?: string | null; // Soft delete timestamp
  colorLabel?: string; // Optional color coding
  reminderDate?: string | null; // ISO 8601 format for reminders
}

/**
 * Full note content stored separately for performance
 */
export interface NoteContent {
  id: UUID; // Same as metadata.id
  body: string; // HTML or Markdown content
  format: 'html' | 'markdown'; // Current format
  blocks?: EditorBlock[]; // Structured blocks for rich editor
  attachments: AttachmentMeta[];
  revisions: RevisionMeta[]; // Version history
  localOnly?: boolean; // Flag to prevent AI processing
  checklistItems?: ChecklistItem[];
}

/**
 * Complete note with both metadata and content
 */
export interface Note extends NoteMetadata {
  content: NoteContent;
}

/**
 * Editor block for structured content
 */
export interface EditorBlock {
  id: UUID;
  type: 'paragraph' | 'heading' | 'list' | 'checklist' | 'table' | 'image' | 'sketch';
  content: string;
  level?: number; // For headings (1-6)
  ordered?: boolean; // For lists
  data?: Record<string, any>; // Additional block-specific data
}

/**
 * Checklist item
 */
export interface ChecklistItem {
  id: UUID;
  text: string;
  completed: boolean;
  completedAt?: string | null;
  order: number;
}

/**
 * Attachment metadata
 */
export interface AttachmentMeta {
  id: UUID;
  noteId: UUID;
  type: 'image' | 'audio' | 'video' | 'pdf' | 'sketch';
  fileName: string;
  filePath: string; // Local absolute path
  thumbnailPath?: string; // For images and videos
  mimeType: string;
  size: number; // In bytes
  duration?: number; // For audio/video in seconds
  dimensions?: {width: number; height: number}; // For images/videos
  createdAt: string;
}

/**
 * Revision metadata for version history
 */
export interface RevisionMeta {
  id: UUID;
  noteId: UUID;
  version: number;
  timestamp: string;
  patch?: string; // Delta/diff from previous version
  snapshotPath?: string; // Full snapshot file path for major revisions
  changeDescription?: string; // Optional description of changes
}

/**
 * Folder for organizing notes
 */
export interface Folder {
  id: UUID;
  name: string;
  color?: string;
  icon?: string;
  parentId?: UUID | null; // For nested folders
  order: number;
  noteCount?: number; // Computed
  createdAt: string;
  updatedAt: string;
}

/**
 * Tag for categorizing notes
 */
export interface Tag {
  id: UUID;
  name: string;
  color?: string;
  noteCount?: number; // Computed
  createdAt: string;
}

/**
 * Smart folder with dynamic filtering
 */
export interface SmartFolder {
  id: UUID;
  name: string;
  icon?: string;
  color?: string;
  criteria: FilterCriteria;
  order: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Filter criteria for smart folders and search
 */
export interface FilterCriteria {
  tags?: UUID[]; // Match any of these tags
  folders?: UUID[]; // Match any of these folders
  hasAttachments?: boolean;
  isPinned?: boolean;
  isArchived?: boolean;
  isLocked?: boolean;
  hasChecklistIncomplete?: boolean;
  dateRange?: {
    start?: string;
    end?: string;
  };
  searchText?: string;
}

/**
 * Search result with highlighting
 */
export interface SearchResult {
  note: NoteMetadata;
  snippet: string;
  highlights: SearchHighlight[];
  relevanceScore: number;
}

/**
 * Search highlight position
 */
export interface SearchHighlight {
  start: number;
  end: number;
  field: 'title' | 'body';
}

/**
 * Note statistics
 */
export interface NoteStats {
  totalNotes: number;
  pinnedNotes: number;
  archivedNotes: number;
  lockedNotes: number;
  deletedNotes: number;
  totalAttachments: number;
  storageUsed: number; // In bytes
  lastModified?: string;
}

/**
 * Export options
 */
export interface ExportOptions {
  format: 'json' | 'markdown' | 'pdf';
  includeAttachments: boolean;
  encrypt?: boolean;
  password?: string;
  noteIds?: UUID[]; // Specific notes to export, or all if undefined
}

/**
 * Import result
 */
export interface ImportResult {
  success: boolean;
  importedCount: number;
  skippedCount: number;
  errors: string[];
  importedNoteIds: UUID[];
}
