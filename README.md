# YapPDF.ai - AI-Powered PDF Chat Application

**Because even PDFs love to chat.**

YapPDF.ai is a cost-optimized, secure PDF chat application that allows users to have conversations with their PDF documents using AI. Built with Next.js 15, Firebase, and Claude Haiku 3.5.

## Features

- **AI-Powered PDF Analysis**: Upload PDFs and get instant AI-generated summaries and insights
- **Interactive Chat**: Ask questions about your PDF and get intelligent responses
- **Cost-Optimized**: Uses Claude Haiku 3.5 exclusively for 94% cost reduction
- **Abuse Prevention**: Google OAuth authentication with daily usage limits
- **Smart Caching**: Reduces API costs by caching Q&A pairs and matching similar questions
- **File Constraints**: 2MB max file size, 3 pages max for optimal cost management

## Technology Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS
- **Authentication**: Firebase Authentication (Google OAuth)
- **Database**: Cloud Firestore (usage tracking)
- **AI**: Anthropic Claude Haiku 3.5
- **PDF Processing**: pdfjs-dist

## Cost Optimization Strategy

### 94.4% Cost Reduction Achieved Through:

1. **Model Selection**: Claude Haiku 3.5 only (no Sonnet)
2. **Token Reduction**: Analysis 2k tokens, Chat 300 tokens
3. **File Limits**: 2MB max, 3 pages max
4. **Smart Caching**: Pre-generated Q&A with fuzzy matching
5. **Usage Limits**: 1 analysis per user per day

## Setup Instructions

### 1. Clone and Install

```bash
npm install
```

### 2. Firebase Setup

1. Create Firebase project at https://console.firebase.google.com/
2. Enable Authentication (Google provider)
3. Enable Firestore Database
4. Deploy security rules from `firestore.rules`

### 3. Environment Variables

Create `.env.local`:

```env
CLAUDE_API_KEY=sk-ant-api03-...
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

### 4. Run Development Server

```bash
npm run dev
```

## Abuse Prevention

- Google OAuth required before upload
- 1 free analysis per day per user
- Server-side limit enforcement via Firestore
- 5-second timeout protection
- Firebase security rules prevent data manipulation

## Cost Savings Example

- **Before (Sonnet)**: $39/day for 100 users
- **After (Haiku)**: $0.88/day for 100 users
- **Savings**: 97.7% reduction ($1,143/month saved)

## License

MIT License
