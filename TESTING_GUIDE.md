# Testing Guide: Multi-Subdomain Setup

## Quick Test (localhost)

### Test General Tool (yappdf.ai)
```bash
npm run dev
# Visit: http://localhost:3000
# Should see: "Chat with Your PDFs Using AI"
# Agent name: "Yap AI"
```

### Test Legal Tool (legal.yappdf.ai)

**Option 1: Edit hosts file (Recommended)**

1. Edit your hosts file:
   ```bash
   sudo nano /etc/hosts
   ```

2. Add this line:
   ```
   127.0.0.1 legal.localhost
   ```

3. Save and exit (Ctrl+X, Y, Enter)

4. Visit:
   ```
   http://legal.localhost:3000
   ```

5. You should see:
   - Title: "Find Specific Clauses in Legal Documents"
   - Agent name: "Legal AI"
   - Legal-specific features
   - Different colors and branding

**Option 2: Browser simulation (Quick test)**

1. Visit http://localhost:3000
2. Open browser DevTools (F12)
3. In Console, run:
   ```javascript
   // Simulate legal subdomain
   Object.defineProperty(window.location, 'hostname', {
     writable: true,
     value: 'legal.localhost'
   });
   location.reload();
   ```

## Test Full Flow

### 1. Upload a Sample Legal PDF

Create a sample contract PDF or use any PDF with legal-looking text:

```
Sample Contract

This Agreement is entered into on [Date]...

TERMINATION CLAUSE:
Either party may terminate this agreement with 30 days notice...

LIABILITY CLAUSE:
The Company shall not be liable for any indirect damages...

INDEMNIFICATION:
Each party agrees to indemnify the other party...
```

### 2. Test Analysis

1. Visit legal.localhost:3000
2. Sign in with Google
3. Upload the PDF
4. Check console for API calls:
   ```
   POST /api/analyze
   Body includes: toolConfigId: "legal"
   ```

### 3. Test Chat Responses

Ask legal-specific questions:
- "What is the termination clause?"
- "Find the liability terms"
- "What are the indemnification requirements?"

**Expected behavior:**
- AI should focus on legal terminology
- Should identify specific clause types
- Should explain in plain English
- More structured, professional tone

### 4. Compare with General Tool

1. Visit localhost:3000 (general tool)
2. Upload the same PDF
3. Ask the same questions

**Expected differences:**
- General tool: More casual tone
- Legal tool: More professional, clause-focused
- Different agent names
- Different UI copy

## Verify Configuration Loading

### Check Tool Config in Browser Console:

```javascript
// Should show tool config
sessionStorage.getItem('toolConfigId')
// Returns: "legal" or "general"

// Check hostname detection
window.location.hostname
// Returns: "legal.localhost" or "localhost"
```

### Check Middleware Headers (Network Tab):

1. Open DevTools → Network
2. Reload page
3. Click any request
4. Check Response Headers:
   ```
   x-yappdf-subdomain: legal  // or "general"
   ```

### Check API Requests:

**Analyze API:**
```javascript
// In Network tab, check POST /api/analyze
// Request payload should include:
{
  "toolConfigId": "legal",
  "pdfText": "...",
  "fileName": "contract.pdf"
}
```

**Chat API:**
```javascript
// Check POST /api/chatpdf
// Server should retrieve toolConfigId from cache
// Should use legal-specific prompts
```

## Visual Verification Checklist

### General Tool (localhost:3000):
- [ ] Hero: "Chat with Your PDFs Using AI"
- [ ] Tagline: "Because even PDFs love to chat"
- [ ] Agent: "Yap AI"
- [ ] Features: Instant Analysis, Natural Chat, Smart Context, 100% Secure
- [ ] Colors: Purple/Blue gradient
- [ ] Trust badges: No Credit Card, Secure & Private, Instant Results, Completely Free

### Legal Tool (legal.localhost:3000):
- [ ] Hero: "Find Specific Clauses in Legal Documents"
- [ ] Tagline: "Find specific clauses in legal documents instantly"
- [ ] Agent: "Legal AI"
- [ ] Features: Clause Identification, Plain English, Risk Flagging, Deadline Tracking
- [ ] Colors: Dark slate/Blue
- [ ] Trust badges: Legal Document Specialist, Confidential & Secure, Instant Clause Search, Free for Legal Professionals

## Test AI Prompts

### General Tool Response Style:
```
User: "What is this document about?"
Expected: Casual, friendly tone. Brief summary in 2-3 sentences.
```

### Legal Tool Response Style:
```
User: "What is this document about?"
Expected: Professional tone. Focus on document type, parties, key obligations.
Includes reminder about legal advice.
```

### Legal-Specific Query:
```
User: "Find the termination clause"
Expected: Identifies specific clause, explains terms, notes notice period.
Legal terminology explained in plain English.
```

## Troubleshooting

### Issue: localhost:3000 shows "Loading..." forever
**Fix:** Check browser console for errors. Likely Firebase auth issue.

### Issue: legal.localhost:3000 not working
**Fix:**
1. Check /etc/hosts file has `127.0.0.1 legal.localhost`
2. Clear DNS cache: `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder` (Mac)
3. Try different browser
4. Check middleware.ts is detecting subdomain correctly

### Issue: Same content on both localhost and legal.localhost
**Fix:**
1. Clear browser cache and localStorage/sessionStorage
2. Check middleware is running: Look for `x-yappdf-subdomain` header
3. Verify tool config loading: Check browser console for errors

### Issue: Wrong agent name in chat
**Fix:**
1. Check sessionStorage has correct toolConfigId
2. Verify chat page is loading tool config
3. Clear session and re-upload PDF

### Issue: AI responses not using legal prompts
**Fix:**
1. Check Network tab: POST /api/analyze should include toolConfigId
2. Check cache manager is storing toolConfigId
3. Check chat API is retrieving toolConfigId from cache

## Production Testing

### Test on Production Domain:

1. Deploy to Vercel/hosting
2. Add DNS records:
   ```
   A record: legal → [server-ip]
   or
   CNAME: legal → yappdf.ai
   ```

3. Visit https://legal.yappdf.ai

4. Run same tests as localhost

### SEO Verification:

View page source and check:
```html
<!-- General tool -->
<title>YapPDF.ai - Chat with Your PDFs Using AI | Free PDF AI Tool</title>
<meta name="description" content="Upload any PDF and chat with it..."/>

<!-- Legal tool -->
<title>Legal Clause Finder - AI-Powered Contract Analysis | YapPDF</title>
<meta name="description" content="Find specific clauses in legal documents..."/>
```

## Performance Testing

### Measure Tool Loading:

```javascript
// In browser console
performance.measure('tool-load-start');
// ... page loads ...
performance.measure('tool-load-end');
const duration = performance.getEntriesByName('tool-load-end')[0].startTime -
                  performance.getEntriesByName('tool-load-start')[0].startTime;
console.log(`Tool loaded in ${duration}ms`);
// Should be < 100ms
```

### API Response Time:

Check Network tab:
- Analyze API: Should be 30-60 seconds (Claude API processing)
- Chat API: Should be 3-10 seconds (cache hit) or 10-20 seconds (cache miss)

## Success Criteria

### Checklist:
- [ ] General tool loads correctly on localhost:3000
- [ ] Legal tool loads correctly on legal.localhost:3000
- [ ] Both tools have different content, branding, features
- [ ] Agent names are different ("Yap AI" vs "Legal AI")
- [ ] Middleware adds correct subdomain header
- [ ] Tool config is stored in sessionStorage
- [ ] Analyze API receives correct toolConfigId
- [ ] Chat API uses tool-specific prompts
- [ ] AI responses reflect tool specialization
- [ ] SEO metadata is tool-specific
- [ ] No errors in browser console
- [ ] No 404s or failed network requests

## Demo Script

### Show to stakeholders:

1. **Open two browser windows side by side**
   - Left: localhost:3000 (general)
   - Right: legal.localhost:3000 (legal)

2. **Compare home pages**
   - Point out different titles, taglines, features
   - Show different trust badges
   - Highlight brand consistency but content differences

3. **Upload same PDF to both**
   - Use a contract or legal document
   - Show both analyze at same time

4. **Ask same question to both**
   - Question: "What is the termination clause?"
   - Show legal tool gives more detailed, professional response
   - Show general tool gives broader, simpler response

5. **Show cost efficiency**
   - Open browser console
   - Show same API endpoints
   - Explain: 1 codebase, 1 API, 2 revenue streams

6. **Explain scalability**
   - Show lib/toolConfigs.ts
   - Point out: "Just add new config, get new tool"
   - No code changes, no extra infrastructure

---

**Ready to test?** Run `npm run dev` and visit http://localhost:3000!
