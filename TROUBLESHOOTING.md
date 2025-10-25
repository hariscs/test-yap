# Troubleshooting Guide

## 🔧 Common Issues and Solutions

### 1. PDF Text Extraction Error

#### Error Message:
```
[ClaudeService] Error extracting text from PDF: Error: Setting up fake worker failed:
"Failed to fetch dynamically imported module: http://cdnjs.cloudflare.com/...pdf.worker.min.js"
```

#### Cause:
PDF.js worker file cannot be loaded from CDN.

#### Solution:
✅ **Already Fixed!** The code now uses jsDelivr CDN which is more reliable:
```typescript
pdfjsLib.GlobalWorkerOptions.workerSrc =
  `https://cdn.jsdelivr.net/npm/pdfjs-dist@${version}/build/pdf.worker.min.js`;
```

#### If Still Occurring:
1. Check your internet connection
2. Ensure no firewall is blocking CDN access
3. Try a different PDF file
4. Check browser console for network errors

---

### 2. "CLAUDE_API_KEY not set" Error

#### Error Message:
```
CLAUDE_API_KEY environment variable is not set
```

#### Solutions:

**Step 1: Verify .env.local exists**
```bash
ls -la .env.local
```

**Step 2: Check .env.local content**
```bash
cat .env.local
```

Should contain:
```
CLAUDE_API_KEY=sk-ant-api03-your-actual-key-here
```

**Step 3: Restart Development Server** ⚠️ **IMPORTANT!**
```bash
# Stop the current dev server (Ctrl+C)
# Then restart:
npm run dev
```

> **Why?** Next.js only loads environment variables on server startup. Changes to `.env.local` require a restart!

**Step 4: Verify API Key Format**
- Must start with `sk-ant-api03-`
- No quotes around the key
- No spaces before or after
- Single line

**Example:**
```bash
# ✅ CORRECT
CLAUDE_API_KEY=sk-ant-api03-abc123...

# ❌ WRONG - has quotes
CLAUDE_API_KEY="sk-ant-api03-abc123..."

# ❌ WRONG - has spaces
CLAUDE_API_KEY = sk-ant-api03-abc123...

# ❌ WRONG - multiline
CLAUDE_API_KEY=sk-ant-api03-
abc123...
```

**Step 5: Check API Key is Valid**
- Log into https://console.anthropic.com/
- Verify key exists and is active
- Check if key has sufficient credits

---

### 3. PDF Analysis Fails Immediately

#### Error: "Sorry, I encountered an error analyzing your PDF"

#### Check These:

**A. Server Console Logs**
Look for detailed error messages:
```bash
# Check terminal where npm run dev is running
[API /analyze] Error: ...
[ClaudeService] Error: ...
```

**B. Browser Console Logs**
Open Developer Tools → Console:
```
[ChatPage] Error analyzing PDF: ...
```

**C. Network Tab**
Check API responses:
1. Open Developer Tools → Network
2. Look for `/api/analyze` request
3. Check response status and body

#### Common Causes:

**1. PDF is Empty or Image-Based**
```
Error: No text could be extracted from PDF
```
**Solution:** Use a text-based PDF, not scanned images

**2. Claude API Error**
```
Claude API error: {"error": {"message": "..."}}
```
**Solution:** Check API key, credits, rate limits

**3. PDF Too Large**
```
Error: ... context window exceeded
```
**Solution:** Use smaller PDF or split into parts

---

### 4. Chat Responses Not Working

#### Error: "PDF session not found"

#### Solutions:

**Check Session ID**
```javascript
// In browser console:
console.log(sessionStorage.getItem('pdfSessionId'));
```

**Clear Session and Re-upload**
```javascript
// In browser console:
sessionStorage.clear();
// Then go to home and upload again
```

**Check Cache**
Server logs should show:
```
[CacheManager] Cached data for session: pdf_...
```

---

### 5. Suggestions Not Appearing

#### Issue: No suggestions dropdown when typing

#### Checks:

**1. Analysis Completed?**
- Suggestions only work after PDF analysis
- Check for: `[ChatPage] Analysis complete!`

**2. Typing Enough Characters?**
- Must type at least 3 characters
- Wait 300ms for debounce

**3. Check Console**
```
[ChatBox] Error fetching suggestions: ...
```

**4. Check API Response**
```bash
# In browser Network tab:
POST /api/suggestions
# Should return suggestions array
```

---

### 6. Development Server Issues

#### Server Won't Start

**Error: Port already in use**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

**Error: Module not found**
```bash
# Clean install
rm -rf node_modules
rm package-lock.json
npm install
```

**TypeScript Errors**
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

---

### 7. API Response Errors

#### 400 Bad Request

**Check Request Body**
All required fields present?
```json
{
  "pdfSessionId": "pdf_...",
  "fileName": "test.pdf",
  "pdfText": "...",
  "fileSize": 1024
}
```

#### 404 Not Found

**Session Expired**
- Cache TTL is 60 minutes
- Re-upload PDF

**Wrong Endpoint**
- Check URL: `/api/analyze` not `/api/analyse`

#### 500 Internal Server Error

**Check Server Logs**
```
[API /analyze] Error: ...
[API /analyze] Error stack: ...
```

**Common causes:**
- Missing API key
- Claude API error
- PDF parsing error
- Network issue

---

### 8. Caching Issues

#### Old Responses Showing

**Clear Cache**
```javascript
// In browser console:
cacheManager.clear();
```

**Check Cache Stats**
```javascript
// In Node.js/server context:
import { cacheManager } from '@/lib/cacheManager';
console.log(cacheManager.getStats());
```

#### Cache Not Working

**Verify Session ID**
- Same session ID used across requests?
- Check logs:
```
[CacheManager] Cache hit for session: pdf_...
[CacheManager] Cache miss for session: pdf_...
```

---

### 9. Performance Issues

#### Analysis Takes Too Long

**Normal Times:**
- Small PDF (1-5 pages): 20-30 seconds
- Medium PDF (10-20 pages): 40-60 seconds
- Large PDF (50+ pages): 60-90 seconds

**If Longer:**
- Check network connection
- Verify Claude API status
- Check PDF file size
- Look for console errors

#### Slow Chat Responses

**Expected Times:**
- Cached: <100ms ⚡
- Haiku: 1-3 seconds
- Suggestions: <50ms

**If Slower:**
- Check Network tab in DevTools
- Look for API errors
- Verify cache is working
- Check server load

---

### 10. Build/Deployment Issues

#### Type Errors

```bash
# Check TypeScript
npm run lint

# Fix auto-fixable issues
npm run lint -- --fix
```

#### Build Fails

```bash
# Clear and rebuild
rm -rf .next
npm run build
```

#### Environment Variables in Production

**Vercel:**
- Add CLAUDE_API_KEY in dashboard
- Settings → Environment Variables
- Redeploy after adding

**Other Platforms:**
- Set CLAUDE_API_KEY env var
- Restart server
- Check logs for "API Key check: Present"

---

## 🔍 Debugging Steps

### General Debugging Process:

1. **Check Browser Console**
   - Open DevTools → Console
   - Look for errors in red
   - Check for [ChatPage] and [ChatBox] logs

2. **Check Server Logs**
   - Terminal running `npm run dev`
   - Look for [API /...] logs
   - Check for [ClaudeService] and [CacheManager] logs

3. **Check Network Requests**
   - DevTools → Network tab
   - Filter by Fetch/XHR
   - Check `/api/analyze` and `/api/chatpdf` responses

4. **Verify Environment**
   ```bash
   # Check .env.local
   cat .env.local

   # Restart server
   # Ctrl+C then npm run dev
   ```

5. **Test with Simple PDF**
   - Use a small, text-based PDF
   - Avoid scanned images
   - Check if error persists

---

## 📝 Logging Levels

### Enable Verbose Logging

All services include detailed console logs:

**Client Side (Browser Console):**
```
[ChatPage] Extracting text from PDF...
[ChatPage] Text extracted. Calling /api/analyze...
[ChatPage] Analysis complete!
[ChatBox] Fetching suggestions...
```

**Server Side (Terminal):**
```
[API /analyze] API Key check: Present (sk-ant-api...)
[API /analyze] Starting analysis for: test.pdf
[API /analyze] PDF text length: 5432 characters
[ClaudeService] Calling Sonnet 4.5 for PDF analysis...
[ClaudeService] Analysis complete: 24 Q&A pairs generated
[CacheManager] Cached data for session: pdf_123...
```

---

## 🆘 Still Having Issues?

### Gather This Information:

1. **Error Message**
   - Complete error from console
   - Stack trace if available

2. **Environment**
   - OS and Node version
   - Browser and version
   - Next.js version

3. **Steps to Reproduce**
   - What you did
   - What happened
   - What you expected

4. **Logs**
   - Server console output
   - Browser console errors
   - Network request details

5. **Configuration**
   - Is .env.local configured?
   - Did you restart after adding API key?
   - What PDF are you testing with?

---

## ✅ Health Check

Run this checklist to verify everything:

- [ ] .env.local file exists
- [ ] CLAUDE_API_KEY is set
- [ ] Dev server restarted after adding key
- [ ] Can upload PDF on home page
- [ ] PDF text extraction works (check console)
- [ ] /api/analyze returns success
- [ ] Summary appears in chat
- [ ] 4 suggested questions show
- [ ] Clicking suggestion gives instant response
- [ ] Typing shows dynamic suggestions
- [ ] New questions get Haiku responses
- [ ] Console shows cache hits
- [ ] No errors in browser/server console

---

## 🔗 Quick Links

- **Claude API Console:** https://console.anthropic.com/
- **API Documentation:** See `API_DOCUMENTATION.md`
- **Implementation Guide:** See `IMPLEMENTATION.md`
- **Quick Start:** See `QUICK_START.md`

---

**If issue persists, check the files mentioned above or review the code comments for detailed explanations!**
