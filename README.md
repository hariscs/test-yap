# YapPDF.ai - AI-Powered PDF Chat Platform

**Because even PDFs love to chat.**

YapPDF.ai is a multi-subdomain AI-powered PDF analysis and chat platform built with Next.js 15, featuring specialized tools for different document types (legal, medical, finance, business, etc.). Each subdomain provides a customized experience with domain-specific AI prompts and branding.

## 🚀 Features

### Core Functionality
- **AI-Powered PDF Analysis**: Upload PDFs and get instant AI-generated summaries with key insights
- **Interactive Chat**: Ask questions about your document and get intelligent, context-aware responses
- **Multi-Subdomain Architecture**: Specialized tools for different use cases (legal, medical, finance, business, etc.)
- **Smart Question Suggestions**: AI-generated relevant questions based on document content
- **Prompt Enhancement**: Intelligent prompt refinement for better answers
- **No Authentication Required**: Completely free and open to use
- **No Usage Limits**: Unlimited PDF analysis and chat

### SEO Optimized
- **Subdomain-Aware Canonical URLs**: Proper canonical tags for each subdomain
- **Dynamic Metadata Generation**: Tool-specific meta tags, titles, and descriptions
- **Article System**: Built-in blog/article functionality for each tool subdomain
- **Sitemap Generation**: Dynamic subdomain-specific sitemaps
- **Robots.txt**: Optimized for search engine crawling

### Supported Subdomains
Each subdomain has its own branding, prompts, and specialized features:

1. **www.yappdf.ai** (General) - General-purpose PDF chat
2. **legal.yappdf.ai** - Legal document analysis and clause finding
3. **medical.yappdf.ai** - Medical report and lab result interpretation
4. **finance.yappdf.ai** - Financial document analysis and categorization
5. **resume.yappdf.ai** - Resume optimization and ATS compatibility
6. **property.yappdf.ai** - Real estate document analysis
7. **insurance.yappdf.ai** - Insurance policy and claim analysis
8. **education.yappdf.ai** - Academic document and transcript analysis
9. **business.yappdf.ai** - Business report and KPI extraction
10. **invoice.yappdf.ai** - Invoice and receipt data extraction
11. **compliance.yappdf.ai** - Compliance and regulatory document review

## 📚 Technology Stack

### Frontend
- **Framework**: Next.js 15.1.3 (App Router with Edge Runtime)
- **React**: 19.0.0
- **TypeScript**: 5.x
- **Styling**: Tailwind CSS 3.4.1
- **UI Components**: Custom components with Lucide React icons
- **Typography**: @tailwindcss/typography for rich content

### Backend & APIs
- **AI Provider**: Anthropic Claude (Haiku 3.5 via API)
- **Alternative AI**: Groq (optional, for fallback or testing)
- **PDF Processing**: pdfjs-dist 5.4.296
- **PDF Generation**: jspdf 3.0.3
- **Markdown Rendering**: react-markdown with remark-gfm

### Infrastructure
- **Deployment**: Vercel-ready (Edge Runtime)
- **Database**: Firebase (optional, for future features)
- **Authentication**: Firebase Auth (optional, not currently used)
- **File Storage**: Client-side processing only (no server storage)

## 🏗️ Project Structure

```
yappdf/
├── app/                          # Next.js 15 App Router
│   ├── api/                      # API routes
│   │   ├── analyze/              # PDF analysis endpoint
│   │   ├── chatpdf/              # Chat endpoint
│   │   ├── enhance-prompt/       # Prompt enhancement
│   │   └── suggestions/          # Question suggestions
│   ├── articles/                 # Article system
│   │   ├── [slug]/               # Dynamic article pages
│   │   └── page.tsx              # Articles index
│   ├── about/                    # About page
│   ├── contact/                  # Contact page
│   ├── privacy/                  # Privacy policy
│   ├── terms/                    # Terms of service
│   ├── disclaimer/               # Disclaimer
│   ├── how-it-works/             # How it works page
│   ├── chat/                     # Chat interface
│   ├── components/               # Shared React components
│   ├── layout.tsx                # Root layout with subdomain-aware metadata
│   ├── page.tsx                  # Homepage
│   ├── robots.ts                 # Dynamic robots.txt
│   ├── sitemap.ts                # Dynamic sitemap.xml
│   ├── manifest.ts               # PWA manifest
│   └── not-found.tsx             # 404 page
├── lib/                          # Utility libraries
│   ├── articles/                 # Article content per subdomain
│   │   ├── general.ts
│   │   ├── legal.ts
│   │   ├── medical.ts
│   │   └── ...
│   ├── toolConfigs.ts            # Subdomain configurations & prompts
│   ├── claudeService.ts          # Claude API integration
│   ├── groqService.ts            # Groq API integration (optional)
│   ├── pdfExtractor.ts           # PDF text extraction
│   ├── constants.ts              # Global constants & theme
│   ├── articleContent.ts         # Article management
│   ├── firebase.ts               # Firebase setup (optional)
│   └── ...
├── public/                       # Static assets
│   ├── icon.png                  # Site favicon
│   ├── apple-icon.png            # Apple touch icon
│   └── og-image.png              # Open Graph image
└── middleware.ts                 # Subdomain routing middleware
```

## 🛠️ Setup & Installation

### 1. Prerequisites
- Node.js 18+ and npm
- Anthropic API key (Claude)
- Optional: Groq API key (alternative AI provider)
- Optional: Firebase project (for future auth/limits)

### 2. Clone and Install
```bash
git clone https://github.com/yourusername/yappdf.git
cd yappdf
npm install
```

### 3. Environment Variables

Create `.env.local` file:

```env
# Required: Anthropic Claude API
CLAUDE_API_KEY=sk-ant-api03-xxxxxxxxxxxxx

# Optional: Groq API (fallback/alternative)
GROQ_API_KEY=gsk_xxxxxxxxxxxxx

# Optional: Firebase (for future auth/tracking)
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXX
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:xxxxx
```

### 4. Run Development Server

```bash
npm run dev
```

Visit:
- http://localhost:3000 - General PDF tool
- http://legal.localhost:3000 - Legal tool (requires hosts file configuration)
- http://finance.localhost:3000 - Finance tool
- etc.

### 5. Build for Production

```bash
npm run build
npm start
```

## 🌐 Subdomain Configuration

### Local Development
To test subdomains locally, add to your `hosts` file:

**Windows**: `C:\Windows\System32\drivers\etc\hosts`
**Mac/Linux**: `/etc/hosts`

```
127.0.0.1  legal.localhost
127.0.0.1  medical.localhost
127.0.0.1  finance.localhost
127.0.0.1  resume.localhost
```

### Production Deployment (Vercel)
1. Deploy to Vercel
2. Add custom domains:
   - `yappdf.ai` → Project
   - `www.yappdf.ai` → Project
   - `legal.yappdf.ai` → Project
   - `medical.yappdf.ai` → Project
   - etc.
3. Configure DNS wildcard: `*.yappdf.ai` → Vercel

## 🔧 Configuration

### Adding a New Tool/Subdomain

1. **Add configuration** in `lib/toolConfigs.ts`:
```typescript
export const TOOL_CONFIGS: Record<string, ToolConfig> = {
  // ... existing configs
  newtool: {
    id: 'newtool',
    subdomain: 'newtool',
    name: 'New Tool Name',
    tagline: 'Tool tagline',
    description: 'Tool description',
    agentName: 'Tool AI',
    primaryColor: '#COLOR',
    accentColor: '#COLOR',
    heroTitle: 'Hero Title',
    heroSubtitle: 'Hero Subtitle',
    features: [...],
    analysisPrompt: {...},
    chatPrompt: {...},
    metaTitle: 'SEO Title',
    metaDescription: 'SEO Description',
    metaKeywords: 'keywords, here',
  },
};
```

2. **Create articles** in `lib/articles/newtool.ts` (optional)
3. **Deploy** - wildcard DNS will automatically route the subdomain

### Customizing AI Prompts

Edit `lib/toolConfigs.ts`:
- `analysisPrompt.systemPrompt` - Initial analysis behavior
- `analysisPrompt.qnaFocus` - What to focus on in analysis
- `chatPrompt.systemPromptTemplate` - Chat behavior and guidelines

## 📝 Article System

Each subdomain can have its own articles/blog posts:

1. Create article in `lib/articles/[subdomain].ts`
2. Article automatically appears at `[subdomain].yappdf.ai/articles`
3. SEO-optimized with canonical tags and metadata

## 🔍 SEO Features

### Canonical URLs
- All pages have subdomain-aware canonical tags
- Prevents duplicate content issues
- Example: `legal.yappdf.ai/privacy` canonicals to itself, not `www.yappdf.ai/privacy`

### Dynamic Sitemaps
- Each subdomain gets its own sitemap
- Includes all pages and articles
- Auto-generated at `/sitemap.xml`

### Robots.txt
- Allows CSS/JS for proper rendering
- Blocks API routes and internal paths
- Includes sitemap reference

## 🚦 API Routes

### POST /api/analyze
Analyzes a PDF and returns summary with Q&A pairs
```json
{
  "pdfText": "extracted text...",
  "fileName": "document.pdf",
  "toolId": "legal"
}
```

### POST /api/chatpdf
Chats with a previously analyzed PDF
```json
{
  "question": "What is the termination clause?",
  "pdfSummary": "...",
  "keyPoints": "...",
  "fileName": "contract.pdf",
  "toolId": "legal"
}
```

### POST /api/suggestions
Generates question suggestions
```json
{
  "pdfSummary": "...",
  "keyPoints": "...",
  "toolId": "legal"
}
```

### POST /api/enhance-prompt
Enhances user prompts for better answers
```json
{
  "userPrompt": "what does this mean?",
  "pdfContext": "...",
  "toolId": "legal"
}
```

## 🎨 Theming & Branding

Global theme defined in `lib/constants.ts`:
- Colors, gradients, fonts
- Shared across all subdomains
- Tool-specific colors in `lib/toolConfigs.ts`

## 📊 Current Status

✅ **Working Features:**
- Multi-subdomain architecture
- AI-powered PDF analysis
- Interactive chat
- SEO optimization (canonical tags, sitemaps)
- Article system
- No authentication required
- No usage limits

❌ **Removed/Optional:**
- User authentication (Firebase Auth setup exists but not enforced)
- Usage tracking (code exists but not active)
- Daily limits (removed)
- File size limits (removed)

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - See LICENSE file for details

## 🆘 Support

- **Issues**: https://github.com/yourusername/yappdf/issues
- **Discussions**: https://github.com/yourusername/yappdf/discussions
- **Email**: support@yappdf.ai

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- AI powered by [Anthropic Claude](https://www.anthropic.com/)
- Icons by [Lucide](https://lucide.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

**Made with ❤️ for the PDF-loving community**
