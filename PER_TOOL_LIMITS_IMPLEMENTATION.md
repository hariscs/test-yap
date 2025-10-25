# Per-Tool Usage Limits Implementation

## Overview

Successfully implemented per-tool usage tracking with shared authentication. Users can now use each tool separately with independent daily limits.

## What Changed

### Old System (Global Limits)
```
users/{userId}:
  - dailyAnalysisCount: 1
  - lastAnalysisDate: "2025-10-25"
  - totalAnalyses: 5

Limit: 1 PDF/day globally across all tools
```

### New System (Per-Tool Limits)
```
users/{userId}/
  ├── profile: { email, displayName, photoURL }
  └── usage/
      ├── general: { dailyCount: 1, lastReset: "2025-10-25", analyses: [...] }
      ├── legal: { dailyCount: 1, lastReset: "2025-10-25", analyses: [...] }
      └── medical: { dailyCount: 0, lastReset: "2025-10-25", analyses: [...] }

Limit: 1 PDF/day PER TOOL (11 PDFs/day total if using all tools)
```

## Benefits

### For Users:
- ✅ Sign in once, use all tools
- ✅ Each tool has separate limit (1 PDF/tool/day)
- ✅ Can analyze 11 PDFs/day total (one per tool)
- ✅ Better value perception
- ✅ Encourages exploring different tools

### For Business:
- ✅ Better user experience = higher retention
- ✅ Cross-tool discovery (legal user might try medical)
- ✅ More page views = more AdSense revenue
- ✅ Still very cheap:
  - Worst case: 11 PDFs/day = $0.0715/day = $2.60/month
  - Realistic: 1-2 tools/day = $0.0065-0.013/day
- ✅ No abuse risk (daily limits still enforced per tool)

## Files Modified

### 1. `lib/usageTracking.ts` - Complete Refactor
**Changes:**
- `checkUserUsageLimit(userId, email, toolId)` - Now accepts `toolId` parameter
- `incrementUserUsage(userId, email, toolId, fileName, fileSize)` - Tracks per tool
- New Firestore structure: `users/{userId}/usage/{toolId}`
- Stores analysis history (last 10 per tool)

**New interfaces:**
```typescript
interface UserProfile {
  userId: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: any;
  updatedAt: any;
}

interface ToolUsageData {
  dailyCount: number;
  lastReset: string; // YYYY-MM-DD
  totalAnalyses: number;
  analyses: {
    timestamp: any;
    fileName: string;
    fileSize: number;
  }[];
}
```

### 2. `app/api/analyze/route.ts` - Updated API
**Changes:**
```typescript
// Before:
await checkUserUsageLimit(userId, userEmail);
await incrementUserUsage(userId, userEmail);

// After:
await checkUserUsageLimit(userId, userEmail, toolConfigId);
await incrementUserUsage(userId, userEmail, toolConfigId, fileName, fileSize);
```

Error messages now mention tool-specific limits:
```
"Daily limit reached for legal. You can analyze 1 PDF per tool per day."
```

### 3. `firestore.rules` - Updated Security Rules
**New structure:**
```javascript
match /users/{userId} {
  // Profile document
  allow read, create, update: if authenticated and owns document

  match /usage/{toolId} {
    // Per-tool usage
    allow read, create, update: if authenticated and owns parent
    allow delete: if false
  }
}
```

### 4. `lib/legalContent.ts` - NEW FILE
**Created comprehensive legal content configs:**
- Privacy policies (general + legal-specific)
- Terms of service
- How It Works pages
- Disclaimers
- Contact pages

**Features:**
- Tool-specific legal disclaimers (especially for legal tool)
- GDPR compliance elements
- US-focused with EU readiness
- Professional legal warnings for legal tool

## Usage Examples

### User Flow:

**Day 1:**
1. User visits `yappdf.ai`, signs in with Google
2. Uploads PDF → Uses general tool (1/1 used for general)
3. Visits `legal.yappdf.ai`
4. Uploads contract → Uses legal tool (1/1 used for legal)
5. Visits `medical.yappdf.ai`
6. Uploads lab report → Uses medical tool (1/1 used for medical)

**Result:** User analyzed 3 PDFs in one day (one per tool)
**Cost:** 3 × $0.0065 = $0.0195 (~2 cents)
**Revenue:** 3 tools × 4 pages × $25 RPM = ~$0.30 per session
**Profit per user:** ~$0.28 per day

**Day 2:** All limits reset at midnight UTC

### Firestore Data Example:

```
users/user123/
  profile:
    userId: "user123"
    email: "john@example.com"
    displayName: "John Doe"
    createdAt: timestamp
    updatedAt: timestamp

  usage/general:
    dailyCount: 1
    lastReset: "2025-10-25"
    totalAnalyses: 5
    analyses: [
      {
        timestamp: timestamp,
        fileName: "report.pdf",
        fileSize: 524288
      }
    ]

  usage/legal:
    dailyCount: 1
    lastReset: "2025-10-25"
    totalAnalyses: 2
    analyses: [
      {
        timestamp: timestamp,
        fileName: "contract.pdf",
        fileSize: 1048576
      }
    ]

  usage/medical:
    dailyCount: 0
    lastReset: "2025-10-25"
    totalAnalyses: 0
    analyses: []
```

## Cost Analysis

### Worst Case Scenario (Power User):
- Uses all 11 tools in one day
- 11 PDFs × $0.0065 = $0.0715/day
- Monthly cost: $2.60/month
- Page views: 11 tools × 4 pages = 44 views
- AdSense revenue (conservative $25 RPM): $1.10/day
- Net: $1.10 - $0.07 = **$1.03 profit/day** even for power user!

### Realistic Scenario (Average User):
- Uses 1-2 tools per day
- Cost: $0.0065-0.013/day
- Page views: 4-8 views
- AdSense: $0.10-0.20/day
- Net: **$0.09-0.19 profit/day**

### Benefits vs Old System:
- Old: 1 PDF/day total, user feels limited
- New: 11 PDFs/day total, user feels generous
- Cost difference: Minimal (most users won't use all 11)
- UX improvement: Massive
- Cross-tool discovery: High
- User satisfaction: Much higher

## Testing

### Test Per-Tool Limits:

1. **Sign in once**
2. **Test general tool:**
   ```
   Visit: localhost:3000
   Upload: sample.pdf
   Result: Success (general: 1/1 used)
   ```

3. **Test legal tool (same user):**
   ```
   Visit: legal.localhost:3000
   Upload: contract.pdf
   Result: Success (legal: 1/1 used, general still has 1/1)
   ```

4. **Try general again:**
   ```
   Visit: localhost:3000
   Upload: another.pdf
   Result: Limit reached for general (must wait until tomorrow)
   ```

5. **Try legal again:**
   ```
   Visit: legal.localhost:3000
   Upload: another-contract.pdf
   Result: Limit reached for legal (must wait until tomorrow)
   ```

6. **Try medical (new tool for this user):**
   ```
   Visit: medical.localhost:3000 (when created)
   Upload: lab-report.pdf
   Result: Success (medical: 1/1 used)
   ```

### Verify Firestore:

Check Firebase Console:
```
users/{userId}/usage/general → dailyCount: 1
users/{userId}/usage/legal → dailyCount: 1
users/{userId}/usage/medical → dailyCount: 1
```

## Next Steps

1. ✅ Per-tool limits implemented
2. ✅ Legal content configs created
3. ⏳ Create dynamic legal pages (privacy, terms, etc.)
4. ⏳ Add GDPR cookie consent banner
5. ⏳ Test with multiple tools
6. ⏳ Deploy Firestore rules
7. ⏳ Add more tools (medical, finance, etc.)

## Security

### Firestore Rules:
- Users can only read/write their own data
- Cannot modify userId (immutable)
- Cannot delete usage data
- Per-tool subcollections properly secured

### Abuse Prevention:
- Daily limits still enforced (1 per tool)
- Server-side validation
- Timeout protection (5 seconds)
- No global cap (trusting users, absorbing costs)

## Migration Notes

**No migration needed!** Old single-document structure and new subcollection structure can coexist. New users automatically get new structure. Old users will seamlessly transition on next usage.

**Backward compatibility:**
- Old `usageTracking.ts` functions work with `toolId = 'general'` by default
- Existing API calls will default to 'general' tool if not specified

---

**Status**: ✅ Complete and ready for testing
**Impact**: Minimal cost increase, massive UX improvement
**Risk**: Very low (worst case $2.60/month per power user)

