# Subdomain-Specific Sitemap & Robots.txt Setup

## Overview
Each subdomain (legal, finance, medical, etc.) automatically generates its own **sitemap.xml** and **robots.txt** file based on the hostname.

## Implementation

### 1. Sitemap (`/app/sitemap.ts`)
**Location**: `/app/sitemap.ts`

**Runtime**: Edge Runtime (required for Cloudflare Pages)
```typescript
export const runtime = 'edge';
```

**How it works**:
- Reads the `host` header from the incoming request
- Uses `getToolConfigFromHostname()` to identify which subdomain is being accessed
- Generates sitemap entries **only for that specific subdomain**
- Includes:
  - Homepage
  - Static pages (about, privacy, terms, disclaimer, contact, how-it-works)
  - Articles index page (if articles exist for that subdomain)
  - Individual article pages (filtered by subdomain)

**Example URLs generated**:
```
For finance.yappdf.ai/sitemap.xml:
https://finance.yappdf.ai/
https://finance.yappdf.ai/about
https://finance.yappdf.ai/articles
https://finance.yappdf.ai/articles/ai-powered-financial-statement-analysis
https://finance.yappdf.ai/articles/ai-tax-document-analysis-deductions-compliance
```

### 2. Robots.txt (`/app/robots.ts`)
**Location**: `/app/robots.ts`

**Runtime**: Edge Runtime (required for Cloudflare Pages)
```typescript
export const runtime = 'edge';
```

**How it works**:
- Reads the `host` header from the incoming request
- Uses `getToolConfigFromHostname()` to identify the subdomain
- Generates subdomain-specific robots.txt with:
  - Allow all HTML pages (`/`)
  - Disallow non-HTML resources (JS, CSS, images, etc.)
  - Points to the correct subdomain sitemap

**Rules applied**:
```
User-agent: *
Allow: /
Disallow: /*.js$
Disallow: /*.css$
Disallow: /*.json$
Disallow: /*.xml$
Disallow: /*.svg$
Disallow: /*.png$
Disallow: /*.jpg$
Disallow: /*.jpeg$
Disallow: /*.webp$
Disallow: /*.ico$
Disallow: /_next/
Disallow: /api/

Sitemap: https://<subdomain>.yappdf.ai/sitemap.xml
```

## Accessing Files

### Production URLs
Each subdomain serves its own files:
- `https://finance.yappdf.ai/sitemap.xml`
- `https://finance.yappdf.ai/robots.txt`
- `https://legal.yappdf.ai/sitemap.xml`
- `https://legal.yappdf.ai/robots.txt`
- `https://medical.yappdf.ai/sitemap.xml`
- `https://medical.yappdf.ai/robots.txt`
- etc.

### Local Development
Test with localhost subdomains:
- `http://finance.localhost:3000/sitemap.xml`
- `http://finance.localhost:3000/robots.txt`
- `http://legal.localhost:3000/sitemap.xml`
- `http://legal.localhost:3000/robots.txt`

## Key Features

### ✅ Automatic Subdomain Detection
Both files automatically detect which subdomain is being accessed using the `host` header.

### ✅ Subdomain-Specific Content
Each subdomain only includes its own:
- Pages
- Articles
- Routes

### ✅ Canonical URLs
All URLs use the correct subdomain format:
```typescript
https://<subdomain>.yappdf.ai/path
```

### ✅ ISO 8601 Dates
All `<lastmod>` tags use proper ISO 8601 format:
```xml
<lastmod>2025-10-29T00:00:00.000Z</lastmod>
```

### ✅ Dynamic Generation
Files are generated on-demand based on:
- Current articles in the database
- Subdomain configuration
- Static pages available

## How to Add New Subdomains

### Step 1: Add Tool Config
Add a new entry to `/lib/toolConfigs.ts`:

```typescript
export const TOOL_CONFIGS: Record<string, ToolConfig> = {
  // ... existing configs ...

  newsubdomain: {
    id: 'newsubdomain',
    subdomain: 'newsubdomain',
    name: 'New Subdomain Tool',
    // ... rest of config
  },
};
```

### Step 2: Create Article File (Optional)
If you want articles, create `/lib/articles/newsubdomain.ts`:

```typescript
import { Article } from '../articleContent';

export const newsubdomainArticles: Article[] = [
  {
    id: '1',
    slug: 'article-slug',
    title: 'Article Title',
    // ... article content
  },
];
```

### Step 3: Register Articles
Add to `/lib/articleContent.ts`:

```typescript
import { newsubdomainArticles } from './articles/newsubdomain';

export const articlesByTool: Record<string, Article[]> = {
  // ... existing articles ...
  newsubdomain: newsubdomainArticles,
};
```

### Step 4: Deploy
Deploy your application. The new subdomain will automatically:
- Generate its own `sitemap.xml`
- Generate its own `robots.txt`
- Include all relevant pages and articles

## Technical Details

### Next.js 14 App Router
Uses Next.js 14's metadata route handlers:
- `sitemap.ts` → generates `sitemap.xml`
- `robots.ts` → generates `robots.txt`

### Edge Runtime
Both files use Edge Runtime for Cloudflare Pages compatibility:
```typescript
export const runtime = 'edge';
```
This is **required** for deployment on Cloudflare Pages and other edge platforms.

### TypeScript Support
Fully typed with Next.js metadata route types:
```typescript
MetadataRoute.Sitemap
MetadataRoute.Robots
```

### Dynamic Route Resolution
Uses Next.js `headers()` API to read the request hostname at runtime:
```typescript
const headersList = await headers();
const hostname = headersList.get('host') || 'www.yappdf.ai';
```

### Subdomain Routing
The `getToolConfigFromHostname()` function handles:
- Production subdomains (`finance.yappdf.ai`)
- Localhost subdomains (`finance.localhost:3000`)
- Main domain (`www.yappdf.ai` or `yappdf.ai`)

## SEO Benefits

### Per-Subdomain Optimization
- Each subdomain has focused, relevant sitemap entries
- No cross-subdomain pollution
- Clean, targeted indexing

### Proper Robots Directives
- Crawlers only index HTML content
- Static assets excluded from indexing
- API routes protected

### Canonical URLs
- All URLs use proper subdomain structure
- No duplicate content issues
- Clear site hierarchy

## Verification

### Test Sitemap
```bash
curl https://finance.yappdf.ai/sitemap.xml
```

### Test Robots.txt
```bash
curl https://finance.yappdf.ai/robots.txt
```

### Validate Sitemap
Submit to Google Search Console:
1. Go to [Google Search Console](https://search.google.com/search-console)
2. Select your property (e.g., `finance.yappdf.ai`)
3. Navigate to Sitemaps
4. Submit: `https://finance.yappdf.ai/sitemap.xml`

## Summary

✅ **Automatic**: No manual sitemap updates needed
✅ **Scalable**: Add new subdomains by just adding tool configs
✅ **SEO-Friendly**: Proper structure, dates, and canonical URLs
✅ **Type-Safe**: Full TypeScript support
✅ **Production-Ready**: Works with Next.js 14 App Router in production
