# YapPDF.ai API Documentation

## 📡 API Endpoints

### 1. Analyze PDF

**Endpoint:** `POST /api/analyze`

**Purpose:** Perform initial comprehensive PDF analysis using Claude Sonnet 4.5

**Request Body:**
```typescript
{
  pdfSessionId: string;      // Unique session identifier
  fileName: string;          // Original PDF filename
  fileSize: number;          // File size in bytes
  pdfText: string;           // Extracted text from PDF
}
```

**Success Response:** `200 OK`
```typescript
{
  success: true,
  data: {
    pdfSessionId: string;
    fileName: string;
    fileSize: number;
    uploadTimestamp: number;
    summary: string;           // Short 2-3 sentence summary
    detailedAnalysis: string;  // Comprehensive analysis
    keyPoints: string[];       // Array of key points
    qnaSet: [                  // 15-30 pre-generated Q&A pairs
      {
        question: string;
        answer: string;
      },
      ...
    ]
  }
}
```

**Error Response:** `400 Bad Request` or `500 Internal Server Error`
```typescript
{
  success: false,
  error: string;  // Error message
}
```

**Example:**
```javascript
const response = await fetch('/api/analyze', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    pdfSessionId: 'pdf_1234567890_abc',
    fileName: 'research-paper.pdf',
    fileSize: 1024000,
    pdfText: 'Extracted text content...'
  })
});

const result = await response.json();
console.log(result.data.summary);
console.log(result.data.qnaSet.length); // e.g., 24 Q&A pairs
```

---

### 2. Chat with PDF

**Endpoint:** `POST /api/chatpdf`

**Purpose:** Handle chat messages with intelligent caching

**Request Body:**
```typescript
{
  pdfSessionId: string;              // Session identifier
  message: string;                   // User's question
  conversationHistory?: [            // Optional conversation context
    {
      role: 'user' | 'assistant';
      content: string;
    },
    ...
  ]
}
```

**Success Response:** `200 OK`
```typescript
{
  success: true,
  response: string;          // AI-generated answer
  isFromCache: boolean;      // True if answer from cached Q&A
  matchedQuestion?: string;  // Original cached question (if from cache)
}
```

**Error Response:** `400 Bad Request`, `404 Not Found`, or `500 Internal Server Error`
```typescript
{
  success: false,
  error: string;
  response: string;  // User-friendly error message
  isFromCache: false;
}
```

**Behavior:**
1. Checks cache for matching Q&A (75% similarity threshold)
2. If match found → returns cached answer instantly
3. If no match → calls Claude Haiku for new response
4. Returns response with cache indicator

**Example:**
```javascript
// Cached response (instant)
const response1 = await fetch('/api/chatpdf', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    pdfSessionId: 'pdf_1234567890_abc',
    message: 'What is the main topic?',
  })
});

const result1 = await response1.json();
console.log(result1.isFromCache); // true
console.log(result1.matchedQuestion); // "What is the main topic of this document?"

// New question (calls Haiku)
const response2 = await fetch('/api/chatpdf', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    pdfSessionId: 'pdf_1234567890_abc',
    message: 'Can you explain section 3 in detail?',
    conversationHistory: [
      { role: 'user', content: 'What is the main topic?' },
      { role: 'assistant', content: 'The main topic is...' }
    ]
  })
});

const result2 = await response2.json();
console.log(result2.isFromCache); // false
```

---

### 3. Get Question Suggestions

**Endpoint:** `POST /api/suggestions`

**Purpose:** Get dynamic question suggestions based on user input

**Request Body:**
```typescript
{
  pdfSessionId: string;   // Session identifier
  partialInput?: string;  // User's partial input (optional)
  limit?: number;         // Max suggestions (default: 5)
}
```

**Success Response:** `200 OK`
```typescript
{
  success: true,
  suggestions: [
    {
      question: string;
      answer: string;
    },
    ...
  ]
}
```

**Error Response:** `400 Bad Request` or `500 Internal Server Error`
```typescript
{
  success: false,
  error: string;
  suggestions: [];
}
```

**Behavior:**
- If no `partialInput`: returns random questions from cache
- If `partialInput` provided: searches for matching questions
- Returns top N matches sorted by relevance

**Example:**
```javascript
// Get initial suggestions (random)
const response1 = await fetch('/api/suggestions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    pdfSessionId: 'pdf_1234567890_abc',
    limit: 4
  })
});

// Get suggestions based on input
const response2 = await fetch('/api/suggestions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    pdfSessionId: 'pdf_1234567890_abc',
    partialInput: 'what are the key',
    limit: 5
  })
});

const result = await response2.json();
console.log(result.suggestions);
// [
//   { question: "What are the key findings?", answer: "..." },
//   { question: "What are the key points?", answer: "..." },
//   ...
// ]
```

---

## 🔐 Authentication

Currently, no authentication is required. All endpoints are public.

**Future Enhancement:** Add API key or session-based authentication.

---

## 🚦 Rate Limiting

**Current:** No rate limiting implemented.

**Recommendation:** Implement rate limiting in production:
- Analysis: 10 requests per minute per IP
- Chat: 30 requests per minute per session
- Suggestions: 60 requests per minute per session

---

## 📊 Response Times

Typical response times:

| Endpoint | Cached | Uncached |
|----------|--------|----------|
| `/api/analyze` | N/A | 30-60s (Sonnet analysis) |
| `/api/chatpdf` | <100ms | 1-3s (Haiku response) |
| `/api/suggestions` | <50ms | N/A |

---

## 🔄 Session Management

### Session ID Format
```
pdf_{timestamp}_{randomString}
```

Example: `pdf_1704123456789_a1b2c3d4e`

### Session Lifecycle
1. Generated on chat page mount
2. Used for all API calls
3. Cache expires after 60 minutes
4. No server-side persistence (in-memory only)

### Best Practices
- Generate new session ID for each PDF upload
- Store session ID in component state
- Pass to all API calls
- Don't reuse across different PDFs

---

## ❌ Error Codes

| Status | Meaning | Common Causes |
|--------|---------|---------------|
| 400 | Bad Request | Missing required fields, invalid data |
| 404 | Not Found | Session not found in cache |
| 405 | Method Not Allowed | Using GET instead of POST |
| 500 | Internal Server Error | Claude API error, parsing failure |

---

## 🧪 Testing with cURL

### Test Analysis Endpoint
```bash
curl -X POST http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "pdfSessionId": "test_session_123",
    "fileName": "test.pdf",
    "fileSize": 1024,
    "pdfText": "This is a test document about artificial intelligence..."
  }'
```

### Test Chat Endpoint
```bash
curl -X POST http://localhost:3000/api/chatpdf \
  -H "Content-Type: application/json" \
  -d '{
    "pdfSessionId": "test_session_123",
    "message": "What is the main topic?"
  }'
```

### Test Suggestions Endpoint
```bash
curl -X POST http://localhost:3000/api/suggestions \
  -H "Content-Type: application/json" \
  -d '{
    "pdfSessionId": "test_session_123",
    "partialInput": "what",
    "limit": 5
  }'
```

---

## 📦 TypeScript Types

All types are defined in `/lib/types/cache.ts`:

```typescript
import {
  QnAPair,
  PDFCacheData,
  AnalyzePDFRequest,
  AnalyzePDFResponse,
  ChatRequest,
  ChatResponse
} from '@/lib/types/cache';
```

---

## 🔧 Configuration

### Environment Variables
```env
CLAUDE_API_KEY=your_api_key_here
```

### Cache Settings
Modify in `/lib/cacheManager.ts`:
```typescript
const cacheManager = new CacheManager(60); // TTL in minutes
```

### API Limits
Modify in respective endpoint files:
- Max tokens (Sonnet): 8000
- Max tokens (Haiku): 2000
- Similarity threshold: 0.75

---

## 🐛 Debugging

### Enable Logging
All services include console logging:

**Client Side:**
```javascript
console.log('[ChatPage] Analysis complete!');
console.log('[ChatBox] Fetching suggestions...');
```

**Server Side:**
```javascript
console.log('[API /analyze] Starting analysis...');
console.log('[CacheManager] Cache hit for session...');
console.log('[ClaudeService] Calling Sonnet 4.5...');
```

### Inspect Cache
```javascript
import { cacheManager } from '@/lib/cacheManager';

// Get cache stats
console.log(cacheManager.getStats());

// Check if session exists
console.log(cacheManager.has('pdf_123'));

// Get cached data
const data = cacheManager.get('pdf_123');
console.log(data?.qnaSet.length);
```

---

## 📈 Monitoring

Track important metrics:

### Cache Performance
```javascript
const stats = cacheManager.getStats();
const hitRate = stats.activeEntries / stats.totalEntries;
console.log(`Cache hit rate: ${hitRate * 100}%`);
```

### API Usage
- Count Sonnet calls (should be 1 per PDF)
- Count Haiku calls (track uncached questions)
- Monitor response times
- Track error rates

---

## 🔒 Security Considerations

1. **API Key Protection**
   - Store in environment variables
   - Never expose in client code
   - Use server-side only

2. **Input Validation**
   - Validate all request bodies
   - Sanitize PDF text input
   - Check session ID format

3. **Rate Limiting**
   - Implement per-IP limits
   - Prevent abuse of expensive Sonnet calls
   - Monitor unusual patterns

4. **Data Privacy**
   - Cache is in-memory only
   - No persistent storage
   - Auto-expire after 60 minutes
   - Clear on session end

---

## 📞 Support

For API issues:
1. Check console logs for detailed errors
2. Verify request format matches documentation
3. Ensure CLAUDE_API_KEY is configured
4. Review response status codes

---

## 🎯 Performance Tips

1. **Optimize Cache Matching**
   - Use appropriate similarity threshold
   - Pre-process questions for better matching

2. **Minimize Haiku Calls**
   - Encourage users to use suggestions
   - Improve cache matching algorithm

3. **Efficient Text Extraction**
   - Limit PDF size
   - Handle large documents in chunks

4. **Monitor Memory**
   - Check cache size regularly
   - Adjust TTL if needed
   - Clear old sessions

---

## 🚀 Production Deployment

### Pre-deployment Checklist
- [ ] Set production CLAUDE_API_KEY
- [ ] Implement rate limiting
- [ ] Add API authentication
- [ ] Set up error monitoring (Sentry, etc.)
- [ ] Configure CORS if needed
- [ ] Optimize cache TTL
- [ ] Add request logging
- [ ] Set up health check endpoints

### Environment Setup
```env
CLAUDE_API_KEY=sk-ant-api03-production-key
NODE_ENV=production
```

### Recommended Services
- **Error Tracking:** Sentry, Rollbar
- **Analytics:** Mixpanel, Amplitude
- **Monitoring:** New Relic, Datadog
- **Logging:** Winston, Pino

---

**Happy Building!** 🎉
