/**
 * AI and Gemini Integration Type Definitions
 * Defines types for AI features, consent management, and activity logging
 */

import {UUID} from './note.types';

/**
 * AI consent status
 */
export type AIConsentStatus = 'not_asked' | 'always_ask' | 'allowed' | 'denied';

/**
 * AI feature types
 */
export type AIFeatureType =
  | 'summarize'
  | 'generate_title'
  | 'auto_tag'
  | 'extract_actions'
  | 'qa'
  | 'rewrite'
  | 'translate'
  | 'grammar_check'
  | 'semantic_search'
  | 'embeddings';

/**
 * AI consent configuration
 */
export interface AIConsent {
  status: AIConsentStatus;
  features: Partial<Record<AIFeatureType, boolean>>; // Per-feature consent
  timestamp: string;
  version: number; // Consent policy version
}

/**
 * AI request payload
 */
export interface AIRequest {
  id: UUID;
  noteId?: UUID;
  feature: AIFeatureType;
  prompt: string;
  context?: string; // Additional context for the AI
  options?: Record<string, any>; // Feature-specific options
  timestamp: string;
  userId?: string; // Optional user identifier
}

/**
 * AI response
 */
export interface AIResponse {
  requestId: UUID;
  result: any; // Feature-specific result
  cached: boolean;
  timestamp: string;
  tokensUsed?: number;
  model?: string;
  error?: string;
}

/**
 * AI activity log entry
 */
export interface AIActivityLog {
  id: UUID;
  requestId: UUID;
  feature: AIFeatureType;
  noteId?: UUID;
  promptHash: string; // SHA-256 hash of the prompt
  promptPreview: string; // First 100 chars for display
  responsePreview: string; // First 100 chars for display
  timestamp: string;
  success: boolean;
  error?: string;
  tokensUsed?: number;
}

/**
 * Summarization options
 */
export interface SummarizationOptions {
  length: 'short' | 'medium' | 'long';
  focus?: 'general' | 'action_items' | 'key_points';
}

/**
 * Summarization result
 */
export interface SummarizationResult {
  summary: string;
  keyPoints?: string[];
  wordCount: number;
}

/**
 * Title generation result
 */
export interface TitleGenerationResult {
  suggestions: string[];
  recommended: string;
}

/**
 * Auto-tagging result
 */
export interface AutoTagResult {
  suggestedTags: Array<{
    name: string;
    confidence: number;
    existingTagId?: UUID;
  }>;
}

/**
 * Action item extracted from note
 */
export interface ActionItem {
  task: string;
  dueDate?: string | null; // ISO 8601 format
  priority?: 'low' | 'medium' | 'high';
  context?: string;
  completed?: boolean;
}

/**
 * Action extraction result
 */
export interface ActionExtractionResult {
  actions: ActionItem[];
  count: number;
}

/**
 * Q&A request
 */
export interface QARequest {
  question: string;
  noteIds?: UUID[]; // Search within specific notes
  conversationHistory?: QAMessage[];
}

/**
 * Q&A message
 */
export interface QAMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  citations?: Array<{noteId: UUID; snippet: string}>;
}

/**
 * Q&A result
 */
export interface QAResult {
  answer: string;
  citations: Array<{
    noteId: UUID;
    noteTitle: string;
    snippet: string;
    relevance: number;
  }>;
  confidence: number;
}

/**
 * Rewrite options
 */
export interface RewriteOptions {
  style?: 'professional' | 'casual' | 'academic' | 'creative';
  operation: 'rewrite' | 'grammar' | 'translate' | 'simplify' | 'expand';
  targetLanguage?: string; // For translation
  tone?: 'formal' | 'friendly' | 'neutral';
}

/**
 * Rewrite result
 */
export interface RewriteResult {
  original: string;
  rewritten: string;
  changes: Array<{
    type: 'grammar' | 'style' | 'clarity';
    original: string;
    suggestion: string;
    position: number;
  }>;
}

/**
 * Semantic search using embeddings
 */
export interface SemanticSearchOptions {
  query: string;
  noteIds?: UUID[]; // Search within specific notes
  limit?: number;
  threshold?: number; // Similarity threshold (0-1)
}

/**
 * Semantic search result
 */
export interface SemanticSearchResult {
  noteId: UUID;
  noteTitle: string;
  similarity: number;
  snippet: string;
}

/**
 * Note embedding
 */
export interface NoteEmbedding {
  noteId: UUID;
  embedding: number[]; // Vector embedding
  version: number; // Embedding model version
  timestamp: string;
}

/**
 * AI settings
 */
export interface AISettings {
  consent: AIConsent;
  rateLimitPerMinute: number;
  requestTimeoutMs: number;
  enableCaching: boolean;
  enableEmbeddings: boolean;
  apiKey?: string; // Stored securely
  useMockMode: boolean;
}

/**
 * AI cache entry
 */
export interface AICacheEntry {
  requestHash: string;
  response: AIResponse;
  timestamp: string;
  expiresAt: string;
  hitCount: number;
}

/**
 * Gemini model configuration
 */
export interface GeminiModelConfig {
  model: string;
  temperature?: number;
  topK?: number;
  topP?: number;
  maxOutputTokens?: number;
  stopSequences?: string[];
}

/**
 * Prompt template
 */
export interface PromptTemplate {
  id: string;
  name: string;
  feature: AIFeatureType;
  systemPrompt: string;
  userPromptTemplate: string; // With {{placeholders}}
  defaultConfig?: GeminiModelConfig;
  editable: boolean;
}
