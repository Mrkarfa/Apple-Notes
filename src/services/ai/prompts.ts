/**
 * AI Prompt Templates
 * Pre-configured prompts for various AI features
 */

import {PromptTemplate, AIFeatureType} from '@/types';
import {GEMINI_MODELS} from '@/constants';

/**
 * Prompt templates for Gemini AI features
 */
export const PROMPT_TEMPLATES: PromptTemplate[] = [
  // Summarization
  {
    id: 'summarize-short',
    name: 'Short Summary',
    feature: 'summarize',
    systemPrompt:
      'You are a concise note summarizer. Generate brief, accurate summaries focusing on key information.',
    userPromptTemplate:
      'Summarize the following note in 40 words or less. Focus on the main points and any action items.\n\nNote text:\n{{TEXT}}',
    defaultConfig: {
      model: GEMINI_MODELS.FLASH,
      temperature: 0.3,
      maxOutputTokens: 100,
    },
    editable: false,
  },
  {
    id: 'summarize-medium',
    name: 'Medium Summary',
    feature: 'summarize',
    systemPrompt:
      'You are a helpful note summarizer. Create comprehensive yet concise summaries.',
    userPromptTemplate:
      'Summarize the following note in approximately 100 words. Include key points, main ideas, and important details.\n\nNote text:\n{{TEXT}}',
    defaultConfig: {
      model: GEMINI_MODELS.FLASH,
      temperature: 0.3,
      maxOutputTokens: 250,
    },
    editable: false,
  },
  {
    id: 'summarize-long',
    name: 'Detailed Summary',
    feature: 'summarize',
    systemPrompt:
      'You are a detailed note summarizer. Provide comprehensive summaries that capture all important information.',
    userPromptTemplate:
      'Create a detailed summary of the following note in approximately 200 words. Include all key points, important details, and actionable insights.\n\nNote text:\n{{TEXT}}',
    defaultConfig: {
      model: GEMINI_MODELS.FLASH,
      temperature: 0.4,
      maxOutputTokens: 500,
    },
    editable: false,
  },

  // Title Generation
  {
    id: 'generate-title',
    name: 'Title Generator',
    feature: 'generate_title',
    systemPrompt:
      'You are a creative title generator. Create concise, descriptive titles that capture the essence of notes.',
    userPromptTemplate:
      'Generate 3-5 concise titles (3-6 words each) for this note. Each title should be descriptive and capture the main topic.\n\nNote text:\n{{TEXT}}\n\nProvide only the titles, one per line.',
    defaultConfig: {
      model: GEMINI_MODELS.FLASH,
      temperature: 0.7,
      maxOutputTokens: 100,
    },
    editable: false,
  },

  // Auto-tagging
  {
    id: 'auto-tag',
    name: 'Auto Tagger',
    feature: 'auto_tag',
    systemPrompt:
      'You are a smart tagging system. Extract relevant tags from note content.',
    userPromptTemplate:
      'Analyze this note and suggest 3-5 relevant tags. Tags should be single words or short phrases that categorize the content.\n\nNote text:\n{{TEXT}}\n\nReturn ONLY a JSON array of tag suggestions with confidence scores:\n[{"tag": "tag-name", "confidence": 0.95}]',
    defaultConfig: {
      model: GEMINI_MODELS.FLASH,
      temperature: 0.4,
      maxOutputTokens: 150,
    },
    editable: false,
  },

  // Action Extraction
  {
    id: 'extract-actions',
    name: 'Action Extractor',
    feature: 'extract_actions',
    systemPrompt:
      'You are an action item extractor. Identify tasks, to-dos, and action items from notes.',
    userPromptTemplate:
      'Extract all action items and tasks from this note. For each action, identify the task, estimated due date (if mentioned), and priority level.\n\nNote text:\n{{TEXT}}\n\nReturn ONLY a JSON array:\n[{"task": "description", "dueDate": "YYYY-MM-DD or null", "priority": "low|medium|high", "context": "brief context"}]',
    defaultConfig: {
      model: GEMINI_MODELS.FLASH,
      temperature: 0.2,
      maxOutputTokens: 500,
    },
    editable: false,
  },

  // Q&A
  {
    id: 'qa-question',
    name: 'Question Answerer',
    feature: 'qa',
    systemPrompt:
      'You are a helpful assistant that answers questions based on user notes. Provide accurate answers and cite the source notes.',
    userPromptTemplate:
      'Based on the following notes, answer this question: {{QUESTION}}\n\nNotes:\n{{CONTEXT}}\n\nProvide a clear answer and cite which note(s) the information came from.',
    defaultConfig: {
      model: GEMINI_MODELS.FLASH,
      temperature: 0.3,
      maxOutputTokens: 500,
    },
    editable: true,
  },

  // Rewriting - Professional
  {
    id: 'rewrite-professional',
    name: 'Professional Rewrite',
    feature: 'rewrite',
    systemPrompt:
      'You are a professional writing assistant. Rewrite text in a professional, formal tone.',
    userPromptTemplate:
      'Rewrite the following text in a professional, formal tone. Maintain the core meaning but improve clarity and professionalism.\n\nOriginal text:\n{{TEXT}}',
    defaultConfig: {
      model: GEMINI_MODELS.FLASH,
      temperature: 0.5,
      maxOutputTokens: 1000,
    },
    editable: true,
  },

  // Rewriting - Casual
  {
    id: 'rewrite-casual',
    name: 'Casual Rewrite',
    feature: 'rewrite',
    systemPrompt:
      'You are a friendly writing assistant. Rewrite text in a casual, conversational tone.',
    userPromptTemplate:
      'Rewrite the following text in a casual, friendly, conversational tone. Keep it natural and approachable.\n\nOriginal text:\n{{TEXT}}',
    defaultConfig: {
      model: GEMINI_MODELS.FLASH,
      temperature: 0.7,
      maxOutputTokens: 1000,
    },
    editable: true,
  },

  // Grammar Check
  {
    id: 'grammar-check',
    name: 'Grammar Checker',
    feature: 'grammar_check',
    systemPrompt:
      'You are a grammar and spelling checker. Fix errors while preserving the original style and meaning.',
    userPromptTemplate:
      'Check and correct grammar, spelling, and punctuation errors in this text. Preserve the original style and meaning.\n\nText:\n{{TEXT}}\n\nProvide the corrected version and list the changes made.',
    defaultConfig: {
      model: GEMINI_MODELS.FLASH,
      temperature: 0.1,
      maxOutputTokens: 1000,
    },
    editable: true,
  },

  // Translation
  {
    id: 'translate',
    name: 'Translator',
    feature: 'translate',
    systemPrompt: 'You are a professional translator. Translate text accurately while preserving meaning and nuance.',
    userPromptTemplate:
      'Translate the following text to {{LANGUAGE}}. Maintain the tone and meaning.\n\nText to translate:\n{{TEXT}}',
    defaultConfig: {
      model: GEMINI_MODELS.FLASH,
      temperature: 0.3,
      maxOutputTokens: 1000,
    },
    editable: true,
  },
];

/**
 * Get prompt template by ID
 */
export const getPromptTemplate = (id: string): PromptTemplate | undefined => {
  return PROMPT_TEMPLATES.find(template => template.id === id);
};

/**
 * Get prompts by feature type
 */
export const getPromptsByFeature = (
  feature: AIFeatureType,
): PromptTemplate[] => {
  return PROMPT_TEMPLATES.filter(template => template.feature === feature);
};

/**
 * Interpolate variables in prompt template
 */
export const interpolatePrompt = (
  template: string,
  variables: Record<string, string>,
): string => {
  let result = template;

  Object.entries(variables).forEach(([key, value]) => {
    const placeholder = `{{${key}}}`;
    result = result.replace(new RegExp(placeholder, 'g'), value);
  });

  return result;
};

/**
 * Build complete prompt for AI request
 */
export const buildPrompt = (
  templateId: string,
  variables: Record<string, string>,
): {system: string; user: string} | null => {
  const template = getPromptTemplate(templateId);

  if (!template) {
    return null;
  }

  return {
    system: template.systemPrompt,
    user: interpolatePrompt(template.userPromptTemplate, variables),
  };
};
