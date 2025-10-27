# YapPDF.ai - Project Overview

## What is YapPDF.ai?

YapPDF.ai is a multi-subdomain PDF analysis application that uses Claude AI (Anthropic) to provide specialized document analysis across different domains. Users can upload PDFs and get intelligent analysis, summaries, and ask questions about their documents.

## Domain Structure

The application operates across multiple subdomains, each specialized for different use cases:

- **medical.localhost:3000** - Medical document analysis (clinical reports, research papers, patient records)
- **legal.localhost:3000** - Legal document analysis (contracts, court documents, legal briefs)
- **general.localhost:3000** - General-purpose document analysis (any PDF type)

Each subdomain maintains **independent usage limits** and tracks user activity separately.

## Technology Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **AI**: Claude 3.5 Haiku API (Anthropic)
- **Database**: Firebase Firestore (Client SDK only)
- **Authentication**: Firebase Auth (Google OAuth)
- **Monetization**: Google AdSense with AdBlocker detection

## Key Features

### 1. Usage Limit System (1 PDF per day per subdomain)

**Architecture**: Client-side only Firebase operations
- Limit check happens BEFORE file upload (prevents unnecessary API calls)
- Counter increments AFTER successful Claude API response (only when cost is incurred)
- Uses flat Firestore document structure with dynamic field naming

**Firestore Document Structure**:
```
users/{userId}
  - uid: string
  - email: string
  - createdAt: timestamp
  - updatedAt: timestamp

  // Medical subdomain
  - medical_dailyCount: number
  - medical_lastReset: string (YYYY-MM-DD)
  - medical_totalAnalyses: number

  // Legal subdomain
  - legal_dailyCount: number
  - legal_lastReset: string (YYYY-MM-DD)
  - legal_totalAnalyses: number

  // General subdomain
  - general_dailyCount: number
  - general_lastReset: string (YYYY-MM-DD)
  - general_totalAnalyses: number
```

**Upload Flow**:
1. User selects PDF file
2. Check if user is authenticated → Show Google login if needed
3. Check daily limit for current subdomain → Show limit modal if exceeded
4. Validate document (minimum 3 pages, max file size, etc.)
5. Upload and process PDF
6. Call Claude API for analysis
7. Increment usage counter AFTER successful response
8. Display results in chat interface

### 2. Query Validator

Filters inappropriate queries before sending to Claude API to save costs and maintain quality:

**Rejection Categories**:
- Greetings (hi, hello, hey)
- Personal questions (who are you, do you feel)
- Romantic/inappropriate content (kiss me, date me, flirting)
- Off-topic queries (weather, sports, entertainment, gaming)
- Spam/nonsense (repeated characters, keyboard mashing)
- Commands/system prompts (ignore instructions, prompt injection)
- Offensive/profanity
- Cross-PDF comparisons (compare this with, difference between PDFs)

**Canned Responses**: Returns helpful pre-written messages instead of calling API

### 3. AdBlocker Detection

**Why**: Free tier is monetized through Google AdSense. Users must view ads to use the service.

**Implementation**:
- Detects if AdBlocker is enabled
- Blocks access to upload functionality if ads are blocked
- Shows modal explaining ads are required for free service
- Premium tier (future) will remove ads

**Revenue Model** (per 1,000 users):
- Medical niche: $210-717 revenue vs $13.68 Claude API cost (ROI: 1,400%-5,014%)
- Legal niche: $280-956 revenue vs $13.68 cost
- General niche: $48-164 revenue vs $13.68 cost

### 4. PDF Analysis with Claude 3.5 Haiku

**API Configuration**:
- Model: `claude-3-5-haiku-20241022`
- Analysis max tokens: 2000 (complete JSON with summary + 8-12 Q&As)
- Chat max tokens: 300 (concise follow-up responses)
- Temperature: 0.7

**Response Format**:
```json
{
  "summary": "3-4 paragraph summary of the document",
  "questions": [
    {
      "question": "What is the main topic?",
      "answer": "Detailed answer based on document content"
    }
  ]
}
```

**Error Handling**:
- Auto-fixes truncated JSON responses
- Closes unclosed braces/brackets/quotes
- Validates JSON structure before parsing

### 5. Firebase Security

**Client-Side Only Architecture**:
- NO Firebase Admin SDK used
- All Firestore operations happen in browser
- Security enforced through Firestore rules
- Server-side API routes do NOT access Firestore

**Firestore Rules**:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

## File Structure

### Core Files

**Usage Tracking**:
- `/lib/usageTracking.ts` - Client-side usage limit checking and counter increment
- Uses `getDocFromServer()` to bypass cache and always fetch fresh data

**PDF Analysis**:
- `/lib/claudeService.ts` - Claude API integration with Haiku 3.5
- `/app/api/analyze/route.ts` - Server-side API endpoint (NO Firestore access)

**Query Validation**:
- `/lib/utils/queryValidator.ts` - Query filtering logic
- `/lib/utils/__tests__/queryValidator.test.ts` - Comprehensive test suite

**UI Components**:
- `/app/components/DynamicHomePage.tsx` - Main upload interface (limit check happens here)
- `/app/chat/page.tsx` - Chat interface (counter increment happens here)
- `/app/components/NavBar.tsx` - Navigation with subdomain-specific branding
- `/app/components/Footer.tsx` - Footer with legal links

**Configuration**:
- `/lib/toolConfigs.ts` - Subdomain-specific prompts and branding
- `/lib/contexts/AuthContext.tsx` - Firebase Auth context provider
- `/firestore.rules` - Firestore security rules
- `/firebase.json` - Firebase project configuration

## Development Setup

### Prerequisites
- Node.js 18+
- Firebase project with Firestore and Authentication enabled
- Anthropic API key (Claude)

### Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

CLAUDE_API_KEY=your_anthropic_api_key
```

### Running Locally

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# The app will be available at:
# http://medical.localhost:3000
# http://legal.localhost:3000
# http://general.localhost:3000
```

### Deploying Firestore Rules

```bash
firebase deploy --only firestore:rules
```

### Building for Production

```bash
npm run build
npm start
```

## QA Testing Guide

### Test Case 1: Usage Limit Enforcement

**Objective**: Verify 1 PDF per day per subdomain limit works correctly

**Steps**:
1. Clear browser data for localhost
2. Go to `http://medical.localhost:3000/`
3. Click "Sign in with Google" and authenticate
4. Upload a PDF file (3+ pages)
5. Wait for analysis to complete
6. Check browser console for: `[Chat] ✅ Usage counter incremented`
7. Check Firebase Console → Firestore → users collection
8. Verify document has `medical_dailyCount: 1` and `medical_lastReset: YYYY-MM-DD`
9. Try uploading a SECOND PDF on medical subdomain
10. Verify limit modal appears IMMEDIATELY (before upload starts)
11. Go to `http://legal.localhost:3000/`
12. Upload PDF on legal subdomain
13. Verify it works (independent limit)

**Expected Results**:
- First upload on each subdomain: Success
- Second upload on same subdomain: Blocked with limit modal
- Console shows `[UsageTracking] ✅ CHECK PASSED` for first upload
- Console shows `[UsageTracking] ❌ CHECK FAILED: Daily limit exceeded` for second upload
- Firestore document updates with correct field names per subdomain

### Test Case 2: Query Validator

**Objective**: Verify inappropriate queries are blocked

**Steps**:
1. Upload a valid PDF and complete analysis
2. In chat interface, try these queries:
   - "hi" → Should show canned response
   - "kiss me" → Should show rejection message
   - "what is the weather" → Should reject (off-topic)
   - "what is this document about" → Should work (valid)
   - "summarize page 3" → Should work (valid)

**Expected Results**:
- Inappropriate queries show canned responses (no API call)
- Valid PDF-related queries call Claude API and return answers
- Console shows `[QueryValidator] ❌ Query rejected` for invalid queries

### Test Case 3: AdBlocker Detection

**Objective**: Verify AdBlocker prevents free tier access

**Steps**:
1. Enable AdBlocker browser extension
2. Go to any subdomain
3. Try to upload PDF
4. Verify upload is blocked with AdBlocker modal
5. Disable AdBlocker
6. Refresh page
7. Verify upload works normally

**Expected Results**:
- AdBlocker enabled: Upload blocked, modal appears
- AdBlocker disabled: Normal functionality

### Test Case 4: Cross-Subdomain Independence

**Objective**: Verify each subdomain tracks limits independently

**Steps**:
1. Upload PDF on `medical.localhost:3000` (uses medical limit)
2. Upload PDF on `legal.localhost:3000` (should work - different limit)
3. Upload PDF on `general.localhost:3000` (should work - different limit)
4. Try second upload on `medical.localhost:3000` (should be blocked)
5. Try second upload on `legal.localhost:3000` (should be blocked)

**Expected Results**:
- Each subdomain has independent daily limit
- Firestore document has separate fields: `medical_dailyCount`, `legal_dailyCount`, `general_dailyCount`

### Test Case 5: Limit Reset at Midnight

**Objective**: Verify limits reset at midnight UTC

**Steps**:
1. Upload PDF and reach daily limit
2. Wait until midnight UTC (or manually change `{toolId}_lastReset` in Firestore to yesterday's date)
3. Refresh browser
4. Try uploading PDF again
5. Verify it works (limit reset)

**Expected Results**:
- After date change, `dailyCount` resets to 0
- User can upload again
- `lastReset` field updates to current date

### Test Case 6: Authentication Flow

**Objective**: Verify Google OAuth works correctly

**Steps**:
1. Go to any subdomain (not logged in)
2. Try to upload PDF
3. Verify Google login modal appears
4. Click "Sign in with Google"
5. Complete OAuth flow
6. Verify redirected back and upload continues
7. Check Firestore for new user document creation

**Expected Results**:
- Unauthenticated users see login modal
- After login, upload continues automatically
- New user document created with all required fields

## Common Issues & Troubleshooting

### Issue 1: Permission Denied Errors

**Symptom**: `Missing or insufficient permissions` in console

**Cause**: Attempting to use client Firebase SDK from server-side API routes

**Solution**:
- All Firestore operations must be client-side only
- Check that `/app/api/analyze/route.ts` does NOT import or call any `usageTracking.ts` functions
- Verify Firestore rules allow authenticated users to access their own documents

### Issue 2: Usage Counter Not Incrementing

**Symptom**: Multiple uploads allowed, counter stays at 0

**Cause**: Firestore cache returning stale data

**Solution**:
- Verify `usageTracking.ts` uses `getDocFromServer()` instead of `getDoc()`
- Clear browser cache and hard refresh (Cmd+Shift+R)
- Check Firebase Console to see actual Firestore data

### Issue 3: Claude API JSON Truncation

**Symptom**: `Failed to parse Claude response` errors

**Cause**: `maxTokens` too low, JSON cut off mid-response

**Solution**:
- Verify `CLAUDE_CONFIG.maxTokens.analysis` is set to 2000 in `claudeService.ts`
- Auto-fix logic should close unclosed braces automatically
- Check Claude API response in network tab

### Issue 4: Multiple Dev Servers Running

**Symptom**: Changes not appearing, stale code running

**Cause**: Multiple `npm run dev` processes on different ports

**Solution**:
```bash
# Kill all node processes
killall -9 node

# Kill specific port
lsof -ti:3000 | xargs kill -9

# Start fresh server
npm run dev
```

### Issue 5: Limit Modal After Upload Starts

**Symptom**: User sees "Uploading..." modal before limit modal appears

**Cause**: Limit check happening too late in upload flow

**Solution**:
- Verify `DynamicHomePage.tsx` calls `checkUserUsageLimit()` BEFORE `setShowModal(true)`
- Check order: Auth check → Limit check → Document validation → Upload
- Limit check should happen at line ~XXX before file processing starts

## Running Tests

### Query Validator Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test queryValidator.test.ts

# Watch mode
npm test -- --watch
```

**Test Coverage**:
- Greetings rejection
- Personal/romantic content filtering
- Off-topic query detection
- Spam/nonsense filtering
- Offensive content blocking
- Valid PDF queries acceptance
- Edge cases (empty strings, very long queries)

### Manual Testing Checklist

- [ ] Upload PDF on each subdomain (medical, legal, general)
- [ ] Verify limit enforcement (1 per day per subdomain)
- [ ] Test query validator with inappropriate queries
- [ ] Check AdBlocker detection works
- [ ] Verify Google OAuth login flow
- [ ] Test cross-subdomain independence
- [ ] Check Firestore document structure matches spec
- [ ] Verify limit resets at midnight
- [ ] Test with multiple users simultaneously
- [ ] Check console for errors/warnings
- [ ] Verify Firebase rules prevent unauthorized access

## Performance & Cost Optimization

### Claude API Costs
- **Haiku 3.5**: $0.80 per million input tokens, $4.00 per million output tokens
- Average PDF analysis: ~$0.01368 per request
- 1,000 analyses: ~$13.68

### Optimization Strategies
1. **Query Validator**: Blocks ~30% of queries with canned responses (saves API calls)
2. **Usage Limits**: 1 PDF per day prevents abuse
3. **AdBlocker Detection**: Ensures ad revenue covers costs
4. **Token Limits**: Analysis capped at 2000 tokens (prevents runaway costs)
5. **Cache**: Session storage prevents re-analysis of same PDF

### Expected Costs
- 1,000 users/month: $13.68 Claude API cost
- Revenue (medical niche): $210-717 from AdSense
- **Net profit**: $196-703 per 1,000 users

## Security Considerations

### Authentication
- Firebase Auth with Google OAuth only
- No password-based auth (reduces security risk)
- User documents restricted to owner only (Firestore rules)

### Data Privacy
- PDFs processed in-memory, not stored permanently
- Session storage cleared on page close
- Firestore only stores metadata (no PDF content)
- Claude API processes PDFs but doesn't train on data (per Anthropic policy)

### Firestore Security
- Read/write restricted to authenticated users
- Users can only access their own documents
- Default deny rule for all other collections
- No admin SDK = no server-side bypass

### Rate Limiting
- Daily limits per subdomain (prevents abuse)
- Query validator blocks spam
- Firebase Auth rate limits login attempts

## Future Enhancements

### Planned Features
1. **Premium Tier**: Remove ads, higher limits, priority processing
2. **Team Workspaces**: Shared document libraries
3. **Export Options**: Download analysis as PDF/DOCX
4. **More Subdomains**: Educational, financial, technical, etc.
5. **Multi-Language**: Support non-English PDFs
6. **OCR Support**: Handle scanned documents
7. **Batch Processing**: Upload multiple PDFs at once (premium)

### Technical Debt
- Add comprehensive error monitoring (Sentry)
- Implement retry logic for failed API calls
- Add loading states for all async operations
- Create admin dashboard for usage analytics
- Add email notifications for limit resets

## Support & Documentation

### For Developers
- Review this document before starting development
- Check `/lib/utils/__tests__/queryValidator.test.ts` for testing examples
- Follow client-side only Firebase architecture (no Admin SDK)
- Use `getDocFromServer()` for all Firestore reads to avoid cache issues

### For QA
- Follow test cases in "QA Testing Guide" section
- Report issues with browser console logs + Firestore screenshots
- Test on multiple browsers (Chrome, Safari, Firefox)
- Check both desktop and mobile views

### For Product/Business
- Monitor Firebase usage dashboard for cost tracking
- Review AdSense revenue reports monthly
- Track conversion rate from free to premium (when available)
- Analyze which subdomains have highest engagement

---

**Last Updated**: October 27, 2025
**Version**: 1.0
**Maintained By**: Development Team
