# Privacy Policy & Data Handling

## Overview

Apple Notes Android App is designed with privacy as a core principle. This document explains how the app handles your data, what information is stored, and how AI features optionally use your content.

## Data Storage

### Local-First Approach

**All user data is stored exclusively on your device by default.** The app does NOT:

- ❌ Automatically upload notes to any cloud service
- ❌ Send data to external servers (except when you explicitly use AI features)
- ❌ Track your usage or behavior
- ❌ Collect analytics without your consent
- ❌ Share data with third parties

### What We Store Locally

The following data is stored on your Android device using encrypted local storage:

1. **Notes Content**
   - Note text (HTML or Markdown)
   - Titles and metadata
   - Timestamps (created, updated, deleted)
   - Organization (folders, tags, pins)
   
2. **Attachments**
   - Images, videos, audio recordings
   - PDF documents
   - Drawing/sketches
   - All stored in app-specific storage directory

3. **App Settings**
   - Theme preference
   - Editor settings
   - Privacy preferences
   - AI consent status

4. **Security Data** (Encrypted)
   - Note lock status
   - PIN codes (hashed)
   - Biometric authentication settings

5. **AI Activity Logs** (Optional, can be deleted anytime)
   - Timestamp of AI requests
   - Feature used (summarize, title generation, etc.)
   - Preview of text sent (first 100 characters)
   - Cached responses

## AI Features & Privacy

### Strictly Opt-In

AI features powered by Google Gemini are **completely optional**. You must:

1. Enable AI features in Settings
2. Review exactly what text will be sent before each request
3. Explicitly approve sending data to Gemini

### What AI Features Send

When you use an AI feature, ONLY the following is sent to Google Gemini:

- **Selected note text** or a portion of it (you see a preview)
- **Your AI request** (e.g., "summarize this note")

We DO NOT send:
- ❌ Your attachments (images, videos, audio)
- ❌ Note metadata (timestamps, folders, tags)
- ❌ Other notes you haven't selected
- ❌ Any personally identifiable information

### Data Sent to Google Gemini

When you use AI features, your selected text is sent to Google's servers for processing. Please review:

- **Google's Privacy Policy**: https://policies.google.com/privacy
- **Gemini API Terms**: https://ai.google.dev/terms

**Important**: Google's processing of your data is subject to their privacy policy. We recommend reading it before using AI features.

### AI Consent Levels

You can choose: 

- **Always Ask**: App asks for permission before each AI request (recommended)
- **Always Allow**: AI features work without asking each time (less secure)
- **Never**: AI features are completely disabled

You can change this setting at any time.

### AI Activity Transparency

We maintain a local log of all AI requests, which you can review at any time: - Date and time of request
- Feature used
- Preview of text sent (first 100 characters)
- Whether the request succeeded

You can **delete all AI logs** from Settings → AI Settings → Delete Activity Log

### Caching

To improve performance and reduce API costs, AI responses are cached locally for 24 hours. You can clear the cache at any time from Settings.

## Encryption

### At-Rest Encryption

- **Locked Notes**: Notes you lock with biometric/PIN are encrypted using AES-256
- **Encryption Keys**: Stored in Android Keystore (hardware-backed, secure)
- **Secure Settings**: Sensitive settings (PIN, AI API keys) are encrypted

### Data Export Encryption

When you export notes, you can choose to encrypt the export file with a password you provide. We use AES-256 encryption.

## Permissions Explained

The app requests the following Android permissions:

| Permission | Purpose | Required? |
|-----------|---------|-----------|
| Storage (Read/Write) | Save notes and attachments | Yes |
| Camera | Take photos for attachments | Optional |
| Microphone | Record audio notes | Optional |
| Biometric | Lock/unlock notes with fingerprint/face | Optional |
| Internet | AI features (Gemini API) | Optional |
| Notifications | Reminders for checklists | Optional |

You can deny any optional permission and the app will continue to work without that specific feature.

## Data Deletion

### Delete Individual Notes

Deleted notes move to "Recently Deleted" and are permanently deleted after 30 days. You can:
- Restore notes from Recently Deleted
- Permanently delete immediately

### Delete All Data

You can completely wipe all app data from Settings → Privacy → Delete All Data. This:
- Deletes all notes and attachments
- Clears all settings
- Removes AI activity logs
- Cannot be undone

### Uninstalling the App

Uninstalling the app will delete all local data. There is no cloud backup to restore from unless you manually exported your notes.

## Third-Party Services

### Google Gemini AI

- **Used For**: Optional AI features (summarization, title generation, etc.)
- **Data Sent**: Only selected note text when you explicitly use AI features
- **Data Retention**: Per Google's policy
- **Privacy Policy**: https://policies.google.com/privacy

### No Other Third Parties

The app does NOT use:
- Analytics services (Google Analytics, Firebase, etc.)
- Crash reporting (unless you opt-in)
- Advertising networks
- Social media integrations

## User Rights & Control

You have complete control over your data:

✅ **Right to Access**: View all your notes and data anytime  
✅ **Right to Export**: Export all notes to JSON, Markdown, or PDF  
✅ **Right to Delete**: Delete individual notes or all data  
✅ **Right to Opt-Out**: Disable AI features completely  
✅ **Right to Review**: See all AI requests in activity log  
✅ **Right to Encryption**: Encrypt sensitive notes and exports  

## Children's Privacy

This app is not directed at children under 13. We do not knowingly collect data from children. If you believe a child has used this app, please contact us.

## Changes to Privacy Policy

We may update this privacy policy. Changes will be reflected in the app and in this document. Continued use of AI features after changes constitutes acceptance.

## Data Breach Policy

In the unlikely event of a security breach affecting user data:

1. We will notify affected users within 72 hours
2. We will detail what data was affected
3. We will provide remediation steps

**Note**: Since all data is stored locally, a breach would require physical access to your device.

## Contact & Questions

For privacy-related questions or concerns:
- Open an issue on GitHub
- Email: [your contact email]

## Consent Language (Shown in App)

> **Privacy Notice**
> 
> This app stores all your notes and attachments on your device by default. No data is sent to external servers unless you explicitly use AI features.
> 
> **AI Features (Optional)**
> 
> AI features using Google Gemini are opt-in only. Before any text is sent to Gemini, you will:
> 1. See exactly what will be sent
> 2. Be asked to confirm
> 3. Have the option to cancel
> 
> You can view and delete all AI activity from Settings → AI → Activity Log.
> 
> **Your Control**
> 
> You can: 
> - Export all your notes at any time
> - Delete individual or all notes
> - Disable AI features completely
> - Review what data has been sent to AI
> 
> For full details, see Privacy Policy.

## Compliance

This app is designed to comply with:
- **GDPR** (General Data Protection Regulation)
- **CCPA** (California Consumer Privacy Act)
- **COPPA** (Children's Online Privacy Protection Act)

### GDPR Compliance

- ✅ Data minimization: We only store what's necessary
- ✅ Right to access: You can view all your data
- ✅ Right to erasure: You can delete all data
- ✅ Right to data portability: You can export data
- ✅ Consent management: AI features require explicit consent

## Security Best Practices

To keep your notes secure:

1. **Enable App Lock**: Use biometric or PIN to lock the app
2. **Lock Sensitive Notes**: Lock individual notes containing sensitive info
3. **Use Encrypted Exports**: Encrypt exports with a strong password
4. **Review AI Logs**: Periodically review what's been sent to AI
5. **Keep Device Secure**: Use device lock screen and keep OS updated

## Frequently Asked Questions

**Q: Where are my notes stored?**  
A: On your Android device in app-specific storage. They are not synced to any cloud.

**Q: Can I backup my notes?**  
A: Yes, use Export to save notes to JSON, which you can then manually backup to cloud storage of your choice.

**Q: What happens if I lose my device?**  
A: Your notes are only on that device. Regularly export and backup to avoid data loss.

**Q: Does AI see my attachments?**  
A: No, only note text is sent to AI, never attachments.

**Q: Can I use the app offline?**  
A: Yes, all core features work offline. Only AI features require internet.

**Q: How do I completely disable AI?**  
A: Settings → AI Settings → Disable All AI Features

**Q: Can I delete AI activity logs?**  
A: Yes, Settings → AI Settings → Delete Activity Log

---

**Last Updated**: November 2025  
**Version**: 1.0.0
