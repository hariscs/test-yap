# YapPDF.ai

**Because even PDFs love to chat.**

YapPDF.ai is a Next.js application that allows users to upload PDF files and chat with them using AI. Upload a document, ask questions, and get intelligent responses based on the PDF content.

## Features

- PDF Upload and Text Extraction
- Split-screen interface (PDF preview + chat)
- Real-time chat interface with AI
- Session-local conversations (no database required)
- Professional, modern UI with consistent theming
- Mobile-responsive design with animated navigation
- 10 Specialized AI tools for different document types
- Tools grid section with internal linking for SEO
- Legal pages (Privacy, Terms, Cookies)
- AdBlock detection with polite messaging
- Support for subdomain-based tool types

## Design System

All colors and design tokens are centralized in `lib/constants.ts` for easy theming:

- **Primary**: #3B82F6 (Bright Blue - intelligence, clarity, trust)
- **Secondary**: #1E293B (Slate Blue-Grey - headings, darker backgrounds)
- **Accent**: #10B981 (Emerald Green - success states)
- **Background**: #F8FAFC (Soft off-white)
- **Text Primary**: #0F172A (Near-black)
- **Text Secondary**: #475569 (Muted grey-blue)

## Project Structure

```
yappdf/
├── app/
│   ├── layout.tsx              # Root layout with navbar, footer, metadata
│   ├── page.tsx                # Homepage with hero, upload, tools grid
│   ├── globals.css             # Global styles with CSS variables
│   ├── api/
│   │   └── chatpdf/
│   │       └── route.ts        # API endpoint for chat (placeholder)
│   ├── components/
│   │   ├── NavBar.tsx          # Navigation with mobile menu
│   │   ├── Footer.tsx          # Footer with links
│   │   ├── ToolCard.tsx        # Tool showcase card
│   │   ├── UploadBox.tsx       # PDF upload component
│   │   ├── ChatBox.tsx         # Chat interface component
│   │   ├── PDFViewer.tsx       # PDF rendering component
│   │   ├── SplitView.tsx       # Split-screen layout
│   │   └── AdBlockDetector.tsx # AdBlock detection component
│   ├── privacy/                # Privacy policy page
│   ├── terms/                  # Terms of service page
│   ├── cookies/                # Cookie policy page
│   ├── contact/                # Contact page with form
│   ├── pricing/                # Pricing plans page
│   └── about/                  # About us page
├── lib/
│   ├── constants.ts            # Global theme constants and config
│   └── prompts.ts              # Prompt templates for different tools
├── middleware.ts               # Subdomain detection middleware
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:

```bash
cd yappdf
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## User Flow

1. **Homepage**: Clean hero section with tagline and description
2. **Upload**: User uploads a PDF file via drag-and-drop or click
3. **Extract**: Text is automatically extracted from the PDF using pdfjs-dist
4. **Question**: User types an initial question in the textarea
5. **Chat**: Click "Yap" button to enter split-screen mode
6. **Interact**: PDF preview on left, AI chat on right
7. **Explore**: Scroll down to see 10 specialized AI tools
8. **Navigate**: Use navbar to access pricing, about, contact, and legal pages

## Specialized Tools

The homepage features 10 AI-powered tools accessible via subdomains:

1. **Legal Document Analyzer** (legal.yappdf.ai) - Summarize or explain legal documents
2. **Policy Explainer** (policy.yappdf.ai) - Decode insurance and refund policies
3. **Academic Paper Simplifier** (academic.yappdf.ai) - Simplify research papers
4. **Resume Reviewer** (resume.yappdf.ai) - Review or anonymize resumes
5. **Invoice Data Extractor** (invoice.yappdf.ai) - Extract data from invoices and receipts
6. **Privacy Data Detector** (privacy.yappdf.ai) - Detect personal or sensitive data
7. **Text Rewriter** (rewrite.yappdf.ai) - Paraphrase or rewrite text
8. **Document Summarizer** (summary.yappdf.ai) - Summarize long PDFs
9. **Clause Finder** (clause.yappdf.ai) - Find specific clauses in documents
10. **Document Comparator** (compare.yappdf.ai) - Compare two document versions

## Components

### NavBar

Responsive navigation bar with:
- Mobile menu with smooth animations
- Logo linking to homepage
- Links to Tools, Pricing, About, Contact
- Fixed positioning with transparent background

### Footer

Professional footer with:
- Brand information
- Quick links section
- Legal links (Privacy, Terms, Cookies)
- Copyright notice

### ToolCard

Displays individual tool information:
- Tool name and description
- "Open Tool" button linking to subdomain
- Hover effects for better UX

### UploadBox

Handles file uploads and PDF text extraction using `pdfjs-dist`.

### PDFViewer

Renders the uploaded PDF in a scrollable viewer using canvas.

### ChatBox

Displays chat messages and handles user input for questions.

### SplitView

Manages the split-screen layout with PDF on left and chat on right.

### AdBlockDetector

Politely detects ad blockers and shows a dismissible message explaining how ads support the free service.

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom CSS variables
- **PDF Processing**: pdfjs-dist
- **AI Integration**: Placeholder (ready for Claude API)

## Design Principles

1. **Consistent Theming**: All colors imported from `lib/constants.ts`
2. **No Hardcoded Colors**: Use constants for maintainability
3. **Professional Look**: Blue tech aesthetic, not playful
4. **Mobile First**: Responsive design with mobile menu animations
5. **SEO Optimized**: Internal linking via tools grid
6. **User Focused**: No emojis in UI, clean and professional

## Current Status

This is the complete frontend setup with:
- Professional UI with consistent theming
- Complete navigation and footer
- Tools showcase grid
- Legal and info pages
- AdBlock detection

The following are NOT yet implemented:
- Claude API integration (placeholder responses only)
- API keys and environment variables
- Backend persistence/database
- Actual form submission handlers
- Deployment configuration
- Authentication

## Next Steps

1. Add Claude API integration to `/api/chatpdf/route.ts`
2. Implement environment variable management
3. Add form submission handlers for contact page
4. Set up analytics and monitoring
5. Deploy to Vercel or other hosting platform
6. Add user authentication (optional)

## Subdomain Support

The middleware supports subdomain-based tool types mapped in `lib/constants.ts`:

- `legal.yappdf.ai` → Legal Document Analyzer (placeholder)
- `policy.yappdf.ai` → Policy Explainer
- `academic.yappdf.ai` → Academic Paper Simplifier
- `resume.yappdf.ai` → Resume Reviewer
- `invoice.yappdf.ai` → Invoice Data Extractor
- `privacy.yappdf.ai` → Privacy Data Detector
- `rewrite.yappdf.ai` → Text Rewriter
- `summary.yappdf.ai` → Document Summarizer
- `clause.yappdf.ai` → Clause Finder
- `compare.yappdf.ai` → Document Comparator

## Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## License

MIT

---

Built with Next.js and pdfjs-dist. Ready for AI-powered PDF conversations!
