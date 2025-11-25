/**
 * Note Store
 * Main storage service for managing notes, folders, and tags
 */

import {
  Note,
  NoteMetadata,
  NoteContent,
  Folder,
  Tag,
  UUID,
  NoteStats,
} from '@/types';
import {mainStorage} from './mmkv.config';
import {STORAGE_KEYS} from '@/constants';
import {generateId, toISOString} from '@/utils';

class NoteStoreClass {
  /**
   * Create a new note
   */
  async createNote(title: string = 'Untitled', folderId?: UUID): Promise<Note> {
    const id = generateId();
    const now = toISOString();

    const metadata: NoteMetadata = {
      id,
      title,
      createdAt: now,
      updatedAt: now,
      pinned: false,
      archived: false,
      folderId: folderId || null,
      tagIds: [],
      locked: false,
      version: 1,
      deletedAt: null,
    };

    const content: NoteContent = {
      id,
      body: '',
      format: 'html',
      attachments: [],
      revisions: [],
    };

    // Save metadata and content
    mainStorage.setObject(`${STORAGE_KEYS.NOTE_METADATA_PREFIX}${id}`, metadata);
    mainStorage.setObject(`${STORAGE_KEYS.NOTE_CONTENT_PREFIX}${id}`, content);

    // Add to note IDs list
    const noteIds = this.getAllNoteIds();
    noteIds.push(id);
    mainStorage.setObject(STORAGE_KEYS.NOTE_IDS, noteIds);

    return {... metadata, content};
  }

  /**
   * Get note by ID
   */
  async getNote(id: UUID): Promise<Note | null> {
    const metadata = mainStorage.getObject<NoteMetadata>(
      `${STORAGE_KEYS.NOTE_METADATA_PREFIX}${id}`,
    );
    const content = mainStorage.getObject<NoteContent>(
      `${STORAGE_KEYS.NOTE_CONTENT_PREFIX}${id}`,
    );

    if (!metadata || !content) return null;

    return {...metadata, content};
  }

  /**
   * Get note metadata only (faster for lists)
   */
  async getNoteMetadata(id: UUID): Promise<NoteMetadata | null> {
    return (
      mainStorage.getObject<NoteMetadata>(
        `${STORAGE_KEYS.NOTE_METADATA_PREFIX}${id}`,
      ) || null
    );
  }

  /**
   * Update note
   */
  async updateNote(
    id: UUID,
    updates: Partial<Omit<Note, 'id' | 'createdAt'>>,
  ): Promise<Note | null> {
    const note = await this.getNote(id);
    if (!note) return null;

    const now = toISOString();

    // Update metadata
    const updatedMetadata: NoteMetadata = {
      ...note,
      ...updates,
      id,
      createdAt: note.createdAt,
      updatedAt: now,
      version: note.version + 1,
    };

    // Update content if provided
    let updatedContent = note.content;
    if (updates.content) {
      updatedContent = {
        ...note.content,
        ...updates.content,
        id,
      };
    }

    mainStorage.setObject(
      `${STORAGE_KEYS.NOTE_METADATA_PREFIX}${id}`,
      updatedMetadata,
    );
    mainStorage.setObject(
      `${STORAGE_KEYS.NOTE_CONTENT_PREFIX}${id}`,
      updatedContent,
    );

    return {...updatedMetadata, content: updatedContent};
  }

  /**
   * Delete note (soft delete)
   */
  async deleteNote(id: UUID): Promise<boolean> {
    const metadata = await this.getNoteMetadata(id);
    if (!metadata) return false;

    metadata.deletedAt = toISOString();
    mainStorage.setObject(`${STORAGE_KEYS.NOTE_METADATA_PREFIX}${id}`, metadata);

    return true;
  }

  /**
   * Permanently delete note
   */
  async permanentlyDeleteNote(id: UUID): Promise<boolean> {
    mainStorage.delete(`${STORAGE_KEYS.NOTE_METADATA_PREFIX}${id}`);
    mainStorage.delete(`${STORAGE_KEYS.NOTE_CONTENT_PREFIX}${id}`);

    // Remove from note IDs list
    const noteIds = this.getAllNoteIds();
    const filtered = noteIds.filter(nid => nid !== id);
    mainStorage.setObject(STORAGE_KEYS.NOTE_IDS, filtered);

    return true;
  }

  /**
   * Restore deleted note
   */
  async restoreNote(id: UUID): Promise<boolean> {
    const metadata = await this.getNoteMetadata(id);
    if (!metadata) return false;

    metadata.deletedAt = null;
    mainStorage.setObject(`${STORAGE_KEYS.NOTE_METADATA_PREFIX}${id}`, metadata);

    return true;
  }

  /**
   * Get all note IDs
   */
  getAllNoteIds(): UUID[] {
    return mainStorage.getObject<UUID[]>(STORAGE_KEYS.NOTE_IDS) || [];
  }

  /**
   * Get all notes (metadata only)
   */
  async getAllNotes(includeDeleted: boolean = false): Promise<NoteMetadata[]> {
    const noteIds = this.getAllNoteIds();
    const notes: NoteMetadata[] = [];

    for (const id of noteIds) {
      const metadata = await this.getNoteMetadata(id);
      if (metadata && (includeDeleted || !metadata.deletedAt)) {
        notes.push(metadata);
      }
    }

    return notes;
  }

  /**
   * Get notes by folder
   */
  async getNotesByFolder(folderId: UUID): Promise<NoteMetadata[]> {
    const allNotes = await this.getAllNotes();
    return allNotes.filter(note => note.folderId === folderId);
  }

  /**
   * Get notes by tag
   */
  async getNotesByTag(tagId: UUID): Promise<NoteMetadata[]> {
    const allNotes = await this.getAllNotes();
    return allNotes.filter(note => note.tagIds.includes(tagId));
  }

  /**
   * Get pinned notes
   */
  async getPinnedNotes(): Promise<NoteMetadata[]> {
    const allNotes = await this.getAllNotes();
    return allNotes.filter(note => note.pinned);
  }

  /**
   * Get archived notes
   */
  async getArchivedNotes(): Promise<NoteMetadata[]> {
    const allNotes = await this.getAllNotes();
    return allNotes.filter(note => note.archived);
  }

  /**
   * Get deleted notes
   */
  async getDeletedNotes(): Promise<NoteMetadata[]> {
    const noteIds = this.getAllNoteIds();
    const notes: NoteMetadata[] = [];

    for (const id of noteIds) {
      const metadata = await this.getNoteMetadata(id);
      if (metadata && metadata.deletedAt) {
        notes.push(metadata);
      }
    }

    return notes;
  }

  /**
   * Get note statistics
   */
  async getStats(): Promise<NoteStats> {
    const allNotes = await this.getAllNotes(true);
    const stats: NoteStats = {
      totalNotes: 0,
      pinnedNotes: 0,
      archivedNotes: 0,
      lockedNotes: 0,
      deletedNotes: 0,
      totalAttachments: 0,
      storageUsed: 0,
    };

    for (const note of allNotes) {
      if (note.deletedAt) {
        stats.deletedNotes++;
      } else {
        stats.totalNotes++;
        if (note.pinned) stats.pinnedNotes++;
        if (note.archived) stats.archivedNotes++;
        if (note.locked) stats.lockedNotes++;
      }

      // Get content for attachment count
      const content = mainStorage.getObject<NoteContent>(
        `${STORAGE_KEYS.NOTE_CONTENT_PREFIX}${note.id}`,
      );
      if (content) {
        stats.totalAttachments += content.attachments.length;
      }
    }

    return stats;
  }

  /**
   * Create folder
   */
  async createFolder(name: string, color?: string): Promise<Folder> {
    const id = generateId();
    const now = toISOString();

    const folder: Folder = {
      id,
      name,
      color: color || '#007AFF',
      order: 0,
      createdAt: now,
      updatedAt: now,
    };

    const folders = this.getFolders();
    folders.push(folder);
    mainStorage.setObject(STORAGE_KEYS.FOLDERS, folders);

    return folder;
  }

  /**
   * Get all folders
   */
  getFolders(): Folder[] {
    return mainStorage.getObject<Folder[]>(STORAGE_KEYS.FOLDERS) || [];
  }

  /**
   * Update folder
   */
  async updateFolder(id: UUID, updates: Partial<Folder>): Promise<Folder | null> {
    const folders = this.getFolders();
    const index = folders.findIndex(f => f.id === id);

    if (index === -1) return null;

    folders[index] = {
      ...folders[index],
      ...updates,
      id,
      updatedAt: toISOString(),
    };

    mainStorage.setObject(STORAGE_KEYS.FOLDERS, folders);
    return folders[index];
  }

  /**
   * Delete folder
   */
  async deleteFolder(id: UUID): Promise<boolean> {
    const folders = this.getFolders();
    const filtered = folders.filter(f => f.id !== id);

    if (filtered.length === folders.length) return false;

    mainStorage.setObject(STORAGE_KEYS.FOLDERS, filtered);

    // Remove folder from all notes
    const notes = await this.getNotesByFolder(id);
    for (const note of notes) {
      await this.updateNote(note.id, {folderId: null});
    }

    return true;
  }

  /**
   * Create tag
   */
  async createTag(name: string, color?: string): Promise<Tag> {
    const id = generateId();

    const tag: Tag = {
      id,
      name,
      color: color || '#34C759',
      createdAt: toISOString(),
    };

    const tags = this.getTags();
    tags.push(tag);
    mainStorage.setObject(STORAGE_KEYS.TAGS, tags);

    return tag;
  }

  /**
   * Get all tags
   */
  getTags(): Tag[] {
    return mainStorage.getObject<Tag[]>(STORAGE_KEYS.TAGS) || [];
  }

  /**
   * Update tag
   */
  async updateTag(id: UUID, updates: Partial<Tag>): Promise<Tag | null> {
    const tags = this.getTags();
    const index = tags.findIndex(t => t.id === id);

    if (index === -1) return null;

    tags[index] = {
      ...tags[index],
      ...updates,
      id,
    };

    mainStorage.setObject(STORAGE_KEYS.TAGS, tags);
    return tags[index];
  }

  /**
   * Delete tag
   */
  async deleteTag(id: UUID): Promise<boolean> {
    const tags = this.getTags();
    const filtered = tags.filter(t => t.id !== id);

    if (filtered.length === tags.length) return false;

    mainStorage.setObject(STORAGE_KEYS.TAGS, filtered);

    // Remove tag from all notes
    const allNotes = await this.getAllNotes();
    for (const note of allNotes) {
      if (note.tagIds.includes(id)) {
        const newTagIds = note.tagIds.filter(tid => tid !== id);
        await this.updateNote(note.id, {tagIds: newTagIds});
      }
    }

    return true;
  }
}

export const NoteStore = new NoteStoreClass();
