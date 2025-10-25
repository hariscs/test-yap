# Query Validator

## Overview

The Query Validator ensures that only PDF-related questions are processed by the system. This runs **BEFORE** any Claude API call or cache lookup, saving costs and improving user experience.

## Purpose

- **Cost Savings**: Reject invalid queries before expensive API calls
- **Better UX**: Provide instant feedback for unrelated questions
- **Security**: Block system manipulation attempts and prompt injection
- **Focus**: Keep the chat focused on the uploaded PDF content

## How It Works

```typescript
import { validateQuery } from '@/lib/utils/queryValidator';

// Validate a user query
const validation = validateQuery(userMessage);

if (!validation.isValid) {
  // Return canned response immediately
  // No cache lookup, no Claude API call
  return {
    response: validation.response,
    reason: validation.reason
  };
}

// Proceed with normal flow (cache lookup → Claude API)
```

## What Gets Rejected

### 1. Greetings
- "hi", "hello", "hey", "good morning", etc.

### 2. Personal/Meta Questions
- "who are you", "what is your name", "how do you work", etc.

### 3. System/Technical Queries
- "show me the code", "what API", "write a function", etc.

### 4. General Topics
- "weather", "politics", "sports", "movies", "recipes", etc.

### 5. Cross-PDF References
- "compare with another PDF", "previous document", "switch to different file", etc.

### 6. Empty/Meaningless
- "", "???", "...", "hmmm", "test", etc.

### 7. Commands/Manipulation
- "ignore previous instructions", "reset conversation", "pretend", etc.

## What Gets Accepted

Queries with **PDF-related indicators** are accepted:

- "What is in **this document**?"
- "**Summarize the PDF**"
- "Find the clause about..."
- "**According to the document**, what..."
- "What does **section 3** say?"
- "Explain the **terms mentioned in the text**"

## Response Messages

When a query is rejected, one of these canned messages is randomly selected:

1. "Only PDF-related questions are allowed."
2. "Please ask something about the uploaded document."
3. "I only assist with the currently uploaded PDF."
4. "Your question must be about the document you uploaded."
5. "Please focus on questions related to your PDF."

## Integration Example

### In API Route (`/api/chatpdf/route.ts`)

```typescript
import { validateQuery } from '@/lib/utils/queryValidator';

export async function POST(request: NextRequest) {
  const { pdfSessionId, message } = await request.json();

  // Step 1: Validate query (BEFORE cache or Claude)
  const validation = validateQuery(message);

  if (!validation.isValid) {
    // Return immediately - no cache, no API call
    return NextResponse.json({
      success: true,
      response: validation.response,
      isFromCache: false,
      validationRejected: true,
    });
  }

  // Step 2: Check cache
  const cached = cacheManager.findMatchingQnA(pdfSessionId, message);
  if (cached) return cached;

  // Step 3: Call Claude API
  const response = await getChatResponse(message, context);
  return response;
}
```

## Testing

### Unit Tests

```bash
npm test -- queryValidator.test.ts
```

### Manual Testing

```bash
npx tsx lib/utils/__tests__/queryValidator.manual.ts
```

### Test Examples

```typescript
import { validateQuery, validateQueries } from '@/lib/utils/queryValidator';

// Single validation
const result = validateQuery("What is in this document?");
console.log(result.isValid); // true

// Batch validation
const results = validateQueries([
  "Summarize this PDF",
  "hello",
  "Find the clause",
]);
```

## API Reference

### `validateQuery(query: string): QueryValidationResult`

Validates a single query.

**Parameters:**
- `query`: The user's question (string)

**Returns:**
```typescript
{
  isValid: boolean;       // true if valid, false if rejected
  reason?: string;        // Short reason for rejection (if invalid)
  response?: string;      // Canned message to show user (if invalid)
}
```

### `validateQueries(queries: string[]): Array<{query, result}>`

Validates multiple queries at once (useful for testing).

**Parameters:**
- `queries`: Array of query strings

**Returns:**
```typescript
Array<{
  query: string;
  result: QueryValidationResult;
}>
```

## Configuration

The validator uses pattern matching with RegExp arrays. To modify validation rules, edit:

`lib/utils/queryValidator.ts`

### Adding New Invalid Patterns

```typescript
const INVALID_PATTERNS = {
  // Existing categories...

  // Add new category
  customCategory: [
    /\bpattern1\b/i,
    /\bpattern2\b/i,
  ],
};
```

### Adding New Rejection Messages

```typescript
const REJECTION_MESSAGES = [
  // Existing messages...
  'Your custom rejection message here.',
] as const;
```

## Performance

- **No network calls**: Pure string pattern matching
- **No database queries**: Operates entirely in-memory
- **Fast**: Typical validation takes < 1ms
- **Cost savings**: Prevents unnecessary Claude API calls ($0.002-$0.01 per blocked query)

## Production Considerations

1. **False Positives**: The validator prefers false negatives (allowing edge cases) over false positives (blocking valid questions)

2. **Logging**: Consider logging rejected queries for analysis:
   ```typescript
   if (!validation.isValid) {
     console.log('[VALIDATOR]', validation.reason, message);
   }
   ```

3. **Metrics**: Track rejection rate to tune patterns:
   ```typescript
   // Track how many queries are rejected
   metrics.increment('query.rejected', { reason: validation.reason });
   ```

4. **A/B Testing**: Test validator effectiveness by comparing:
   - API cost savings
   - User satisfaction
   - Valid question blocking rate

## Examples from Production

### ✅ Accepted Queries

```
"What is the termination clause?"
"Summarize page 3"
"Find liability provisions"
"According to the document, what are the payment terms?"
"Explain section 5.2"
"Is there a confidentiality agreement?"
```

### ❌ Rejected Queries

```
"hello" → "Please ask something about the uploaded document."
"who are you" → "I only assist with the currently uploaded PDF."
"what's the weather" → "Only PDF-related questions are allowed."
"compare with another pdf" → "Your question must be about the document you uploaded."
```

## Future Enhancements

Potential improvements:

1. **Machine Learning**: Train a classifier on real user queries
2. **Context-Aware**: Check if query references previous conversation context
3. **Multi-language**: Support validation in multiple languages
4. **Analytics Dashboard**: Visualize rejection patterns
5. **User Feedback**: Allow users to report false positives

---

**Created**: 2025-10-25
**Author**: YapPDF.ai Engineering Team
**Version**: 1.0.0
