# Apple Notes - Android Note-Taking App

> A production-ready Android note-taking application built with React Native, TypeScript, and Tailwind CSS, featuring on-device storage and optional AI-powered features using Google Gemini.

## Overview

This is a full-featured note-taking app inspired by Apple Notes, specifically designed for Android with a focus on privacy, performance, and user experience. All notes and attachments are stored locally on the device by default, with optional AI features that require explicit user consent.

## ✨ Features

### Core Functionality
- ✅ **Rich Text Editing**: Bold, italic, underline, headings, lists, tables
- ✅ **Checklists**: Interactive to-do lists with completion tracking
- ✅ **Markdown Support**: Toggle between rich text and markdown editing
- ✅ **Media Attachments**: Images, videos, audio recordings, PDFs
- ✅ **Drawing & Sketching**: Freehand drawing canvas with save as PNG/vector
- ✅ **Organization**: Folders, tags, smart folders, pinned notes
- ✅ **Search**: Full-text search with filtering by tags, folders, attachments
- ✅ **Version History**: Local revision tracking with diff and restore
- ✅ **Security**: Biometric authentication for individual notes and app-level lock
- ✅ **Export/Import**: JSON, Markdown, and PDF export with encryption option

### AI Features (Optional, Opt-in)
- 🤖 **Note Summarization**: Generate concise summaries (short/medium/long)
- 🏷️ **Auto-tagging**: AI-powered tag suggestions
- 📝 **Title Generation**: Automatic title creation from content
- ✅ **Action Extraction**: Convert notes into actionable TODO items
- 💬 **Q&A Mode**: Chat interface to query your notes
- ✍️ **Rewriting Tools**: Grammar check, tone adjustment, translation
- 🔍 **Semantic Search**: AI-powered similarity search using embeddings

## 🛠️ Technology Stack

- **Framework**: React Native 0.73.1
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS via NativeWind
- **Navigation**: React Navigation v6
- **Storage**: react-native-mmkv, react-native-fs
- **Security**: react-native-biometrics, react-native-keychain
- **AI**: @google/generative-ai (Google Gemini)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env

# Run on Android
npm run android
```

## 📖 Full Documentation

See the comprehensive documentation files for complete details:
- Installation and setup instructions
- Architecture and project structure
- Privacy and security details
- Troubleshooting guide
- API documentation
