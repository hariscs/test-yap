# Dummy Mode Documentation

## Overview

Dummy Mode allows you to test the YapPDF.ai UI/UX without making actual calls to the Claude API. This is perfect for:

- **Frontend Development**: Test UI components and interactions without API costs
- **Demo Purposes**: Showcase the application flow without API dependencies
- **Local Testing**: Develop features without needing a valid API key
- **Cost Control**: Prevent accidental API usage during development

## How It Works

When Dummy Mode is enabled, the application:

1. **Skips Claude API calls** entirely
2. **Returns realistic dummy data** that mimics actual API responses
3. **Simulates API delays** (800-2000ms) for realistic UX testing
4. **Logs to console** with 🎭 emoji to indicate dummy mode is active

## Enabling Dummy Mode

### Step 1: Update Environment Variable

Edit your `.env.local` file and add/update:

```bash
NEXT_PUBLIC_DUMMY_MODE=true
```

### Step 2: Restart Development Server

```bash
npm run dev
```

That's it! The application will now use dummy responses.

## Disabling Dummy Mode

To switch back to real Claude API calls:

```bash
# In .env.local
NEXT_PUBLIC_DUMMY_MODE=false
```

Or simply remove the line entirely.

## What Gets Mocked

### 1. PDF Analysis (`analyzePDFWithHaiku`)

**Real API Call:**
- Sends PDF text to Claude API
- Waits for analysis (2-4 seconds)
- Costs tokens based on input size

**Dummy Mode:**
- Returns pre-generated analysis data
- Simulates 1.2-2 second delay
- **Cost: $0.00**

**Dummy Response Includes:**
- Summary (2-3 sentences)
- Detailed Analysis (3 paragraphs)
- Key Points (7 items)
- Q&A Set (10 question-answer pairs)

### 2. Chat Responses (`getChatResponseWithHaiku`)

**Real API Call:**
- Sends question + context to Claude
- Waits for response (1-2 seconds)
- Costs tokens per question

**Dummy Mode:**
- Pattern-matches the question
- Returns contextual dummy response
- Simulates 600-1200ms delay
- **Cost: $0.00**

**Supported Question Patterns:**
- Summary questions → Returns document overview
- Key points → Returns main points list
- Recommendations → Returns suggested actions
- Cost/Budget → Returns financial analysis
- Risks → Returns risk assessment
- Timeline → Returns implementation schedule
- Stakeholders → Returns stakeholder info
- Process/Implementation → Returns methodology
- Benefits → Returns value proposition
- Metrics/Data → Returns success KPIs
- *Default* → Returns generic contextual response

## Technical Implementation

### File Structure

```
lib/
├── dummyData.ts          # Dummy data generation
├── claudeService.ts      # Updated with dummy mode checks
└── types/
    └── cache.ts          # Shared types
```

### Key Functions

#### `isDummyModeEnabled()`
```typescript
export function isDummyModeEnabled(): boolean {
  return process.env.NEXT_PUBLIC_DUMMY_MODE === 'true';
}
```

#### `generateDummyAnalysis()`
```typescript
export function generateDummyAnalysis(
  fileName: string,
  fileSize: number
): PDFCacheData {
  // Returns complete analysis structure
}
```

#### `generateDummyChatResponse()`
```typescript
export function generateDummyChatResponse(
  question: string
): string {
  // Pattern matches and returns contextual response
}
```

#### `simulateApiDelay()`
```typescript
export function simulateApiDelay(
  minMs: number = 800,
  maxMs: number = 1500
): Promise<void> {
  // Simulates realistic API latency
}
```

### Integration Points

**claudeService.ts** - Both main functions check dummy mode first:

```typescript
export async function analyzePDFWithHaiku(...) {
  // DUMMY MODE: Return dummy data without calling API
  if (isDummyModeEnabled()) {
    console.log('🎭 DUMMY MODE: Using dummy analysis data');
    await simulateApiDelay(1200, 2000);
    return generateDummyAnalysis(fileName, pdfText.length);
  }

  // ... real API call code ...
}

export async function getChatResponseWithHaiku(...) {
  // DUMMY MODE: Return dummy response without calling API
  if (isDummyModeEnabled()) {
    console.log('🎭 DUMMY MODE: Using dummy chat response');
    await simulateApiDelay(600, 1200);
    return generateDummyChatResponse(question);
  }

  // ... real API call code ...
}
```

## Console Output

When Dummy Mode is active, you'll see console logs:

```
🎭 DUMMY MODE: Using dummy analysis data instead of calling Claude API
🎭 DUMMY MODE: Using dummy chat response instead of calling Claude API
```

This helps developers know when they're testing with dummy data.

## Testing Checklist

Use this checklist to verify Dummy Mode works correctly:

### PDF Upload Flow
- [ ] Upload a PDF file
- [ ] See processing modal with progress
- [ ] Verify analysis completes in ~1.5-2 seconds
- [ ] Check console for "🎭 DUMMY MODE" log
- [ ] Confirm summary and key points display

### Chat Flow
- [ ] Ask a summary question (e.g., "What is the main purpose?")
- [ ] Verify response appears in ~800ms-1.2s
- [ ] Check console for "🎭 DUMMY MODE" log
- [ ] Ask various question types (risks, costs, timeline, etc.)
- [ ] Confirm contextual responses match question patterns

### Edge Cases
- [ ] Test with very long questions
- [ ] Test with generic questions (should get default response)
- [ ] Test conversation history (multiple back-and-forth)
- [ ] Verify cached Q&A pairs still work (they bypass Claude API anyway)

## Cost Savings

**Without Dummy Mode** (during active development):
- 10 PDF uploads/day × $0.01 = **$0.10/day**
- 50 chat questions/day × $0.005 = **$0.25/day**
- **Total: ~$0.35/day = $10.50/month**

**With Dummy Mode**:
- **$0.00** during frontend development
- Only pay for API calls when testing actual AI quality

## Production Deployment

**IMPORTANT**: Always set `NEXT_PUBLIC_DUMMY_MODE=false` (or remove it) in production environments!

### Vercel/Production Environment Variables

```bash
# ❌ DO NOT set this in production
NEXT_PUBLIC_DUMMY_MODE=false

# ✅ Or simply don't include it at all
```

### Safety Check

The dummy mode only activates when explicitly set to `'true'` (string), so the default is always real API mode.

## Customizing Dummy Data

To customize the dummy responses, edit `lib/dummyData.ts`:

### Change Analysis Content
```typescript
export function generateDummyAnalysis(...) {
  return {
    summary: 'Your custom summary here...',
    keyPoints: [
      'Custom point 1',
      'Custom point 2',
      // ...
    ],
    // ...
  };
}
```

### Add Question Patterns
```typescript
export function generateDummyChatResponse(question: string): string {
  const questionLower = question.toLowerCase();

  // Add your custom pattern
  if (questionLower.includes('your keyword')) {
    return 'Your custom response here';
  }

  // ... existing patterns ...
}
```

### Adjust Delays
```typescript
// Make responses faster (min 300ms, max 600ms)
await simulateApiDelay(300, 600);

// Make responses slower (min 2s, max 3s)
await simulateApiDelay(2000, 3000);
```

## Troubleshooting

### Issue: API calls still happening
**Solution**: Check `.env.local` has `NEXT_PUBLIC_DUMMY_MODE=true` (exact string) and restart dev server

### Issue: No console logs showing
**Solution**: Open browser DevTools console (F12). Logs appear in browser console, not terminal.

### Issue: Responses too fast/slow
**Solution**: Adjust delay ranges in `dummyData.ts` `simulateApiDelay()` calls

### Issue: Dummy responses don't make sense
**Solution**: Customize the dummy data in `lib/dummyData.ts` to match your testing needs

## Future Enhancements

Potential improvements to dummy mode:

- [ ] Tool-specific dummy data (different responses per subdomain)
- [ ] Configuration file for customizable dummy responses
- [ ] Admin panel to edit dummy data without code changes
- [ ] Record/replay mode to capture real API responses for testing
- [ ] Randomized variations in dummy data for more realistic testing
- [ ] Localization support for multi-language dummy responses

## Summary

Dummy Mode is a powerful development tool that:

✅ **Saves money** during development
✅ **Works offline** (no API needed)
✅ **Realistic UX** with simulated delays
✅ **Easy toggle** via environment variable
✅ **Safe by default** (disabled in production)
✅ **Fully customizable** dummy responses

Happy testing! 🎭
