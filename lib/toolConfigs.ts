/**
 * Tool Configuration System
 *
 * This file manages configurations for all YapPDF tools across different subdomains.
 * Each tool has its own branding, prompts, and specialized behavior while sharing
 * the same underlying infrastructure.
 */

import { AnalysisPromptConfig, ChatPromptConfig } from './claudeService';

export interface ToolConfig {
  // Basic Info
  id: string;
  subdomain: string;
  name: string;
  tagline: string;
  description: string;

  // Branding
  agentName: string;
  primaryColor: string;
  accentColor: string;

  // UI Copy
  heroTitle: string;
  heroSubtitle: string;
  uploadButtonText: string;
  uploadPlaceholder: string;
  chatPlaceholder: string;

  // Features (displayed on home page)
  features: {
    icon: string;
    title: string;
    description: string;
  }[];

  // Trust indicators
  trustBadges: string[];

  // AI Prompts (tool-specific)
  analysisPrompt: AnalysisPromptConfig;
  chatPrompt: ChatPromptConfig;

  // SEO
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

/**
 * Tool Configurations
 */
export const TOOL_CONFIGS: Record<string, ToolConfig> = {
  // General PDF Tool (main site)
  general: {
    id: 'general',
    subdomain: 'www',
    name: 'YapPDF.ai',
    tagline: 'Because even PDFs love to chat',
    description: 'Chat with your PDFs using AI. Upload any PDF and ask questions instantly.',

    agentName: 'Yap AI',
    primaryColor: '#8B5CF6',
    accentColor: '#3B82F6',

    heroTitle: 'Chat with Your PDFs Using AI',
    heroSubtitle: 'Upload any PDF and start asking questions. Get instant answers powered by advanced AI.',
    uploadButtonText: 'Choose PDF File',
    uploadPlaceholder: 'Drop your PDF here or click to browse',
    chatPlaceholder: 'Ask anything about your PDF...',

    features: [
      {
        icon: '',
        title: 'Instant Analysis',
        description: 'Get a complete summary and key insights in seconds',
      },
      {
        icon: '',
        title: 'Natural Chat',
        description: 'Ask questions in plain English, get clear answers',
      },
      {
        icon: '',
        title: 'Smart Context',
        description: 'AI understands your document\'s full context',
      },
      {
        icon: '',
        title: '100% Secure',
        description: 'Your documents are processed securely and privately',
      },
    ],

    trustBadges: [
      'No Credit Card Required',
      '100% Secure & Private',
      'Instant Results',
      'Completely Free',
    ],

    analysisPrompt: {
      systemPrompt: 'You are an expert document analyst. Analyze the PDF concisely and create a structured breakdown for Q&A.',
      analysisInstructions: 'Analyze this document and provide a structured breakdown covering main themes and key insights.',
      qnaFocus: [
        'Main topics and themes',
        'Key details and findings',
        'Important concepts explained',
        'Practical insights and takeaways',
      ],
    },

    chatPrompt: {
      systemPromptTemplate: `Answer questions about this PDF concisely.

{fileName}:

SUMMARY: {summary}

KEY POINTS:
{keyPoints}

Answer in 2-3 sentences max. Be direct.`,
      responseGuidelines: 'Answer in 2-3 sentences max. Be direct.',
    },

    metaTitle: 'YapPDF.ai - Chat with Your PDFs Using AI | Free PDF AI Tool',
    metaDescription: 'Upload any PDF and chat with it using advanced AI. Get instant summaries, ask questions, and extract insights. 100% free, no signup required.',
    metaKeywords: 'PDF chat, AI PDF reader, PDF analyzer, document AI, PDF questions, free PDF tool',
  },

  // Legal Clause Finder (legal.yappdf.ai)
  legal: {
    id: 'legal',
    subdomain: 'legal',
    name: 'Legal Clause Finder',
    tagline: 'Find specific clauses in legal documents instantly',
    description: 'AI-powered legal document analysis. Identify clauses, understand terms, and analyze contracts in seconds.',

    agentName: 'Legal AI',
    primaryColor: '#0F172A',
    accentColor: '#1E40AF',

    heroTitle: 'Find Specific Clauses in Legal Documents',
    heroSubtitle: 'Upload contracts, agreements, or legal documents. AI identifies clauses, explains terms, and highlights key obligations.',
    uploadButtonText: 'Upload Legal Document',
    uploadPlaceholder: 'Drop your contract or legal PDF here',
    chatPlaceholder: 'Ask about clauses, terms, obligations...',

    features: [
      {
        icon: '',
        title: 'Clause Identification',
        description: 'Instantly find termination, liability, indemnification clauses',
      },
      {
        icon: '',
        title: 'Plain English',
        description: 'Complex legal terms explained in simple language',
      },
      {
        icon: '',
        title: 'Risk Flagging',
        description: 'Highlights unusual or potentially problematic terms',
      },
      {
        icon: '',
        title: 'Deadline Tracking',
        description: 'Identifies important dates and obligations',
      },
    ],

    trustBadges: [
      'Legal Document Specialist',
      'Confidential & Secure',
      'Instant Clause Search',
      'Free for Legal Professionals',
    ],

    analysisPrompt: {
      systemPrompt: `You are a legal document specialist with expertise in contract analysis and clause identification. Analyze legal documents with precision, focusing on:
- Identifying specific clauses (termination, liability, indemnification, non-compete, confidentiality, etc.)
- Explaining legal terms in plain English
- Highlighting important obligations, rights, and deadlines
- Flagging unusual or potentially problematic terms
- Noting jurisdiction and governing law

Be thorough but concise. Always maintain professional accuracy.`,
      analysisInstructions: `Analyze this legal document and provide a structured breakdown:
1. Document type and purpose
2. Key parties involved
3. Main obligations and rights
4. Important clauses (termination, liability, indemnification, etc.)
5. Critical dates and deadlines
6. Notable terms or red flags`,
      qnaFocus: [
        'Specific clause identification (termination, liability, indemnification, non-compete, confidentiality)',
        'Legal terms explained in plain English',
        'Party obligations and rights',
        'Important dates, deadlines, and notice periods',
        'Jurisdiction and governing law',
        'Unusual or potentially problematic terms',
        'Remedies and dispute resolution',
        'Payment terms and financial obligations',
      ],
    },

    chatPrompt: {
      systemPromptTemplate: `You are a legal document specialist. Answer questions about this legal document with precision and clarity.

DOCUMENT: {fileName}

SUMMARY: {summary}

KEY CLAUSES AND TERMS:
{keyPoints}

Guidelines:
- Identify specific clauses when asked (e.g., "termination clause", "liability clause")
- Explain legal terms in plain English
- Be precise about obligations, dates, and conditions
- Flag any unusual or concerning terms
- Cite specific sections when possible
- Answer in 2-3 sentences for clarity

IMPORTANT: This is AI analysis, not legal advice. Users should consult licensed attorneys for legal decisions.`,
      responseGuidelines: 'Provide precise, professional answers in 2-3 sentences. Focus on specific clauses and legal terms.',
    },

    metaTitle: 'Legal Clause Finder - AI-Powered Contract Analysis | YapPDF',
    metaDescription: 'Find specific clauses in legal documents instantly. AI analyzes contracts, identifies terms, and explains obligations in plain English. Free tool for legal professionals.',
    metaKeywords: 'legal clause finder, contract analyzer, legal document AI, clause search, contract review, legal tech, AI contract analysis',
  },
};

/**
 * Get tool configuration based on hostname
 * @param hostname - The request hostname (e.g., 'legal.yappdf.ai', 'www.yappdf.ai')
 * @returns Tool configuration
 */
export function getToolConfigFromHostname(hostname: string): ToolConfig {
  // Handle localhost
  if (hostname.includes('localhost') || hostname.includes('127.0.0.1')) {
    // Check for subdomain in localhost (e.g., legal.localhost:3000)
    const parts = hostname.split('.');
    if (parts.length > 1 && parts[0] !== 'localhost') {
      const subdomain = parts[0];
      return TOOL_CONFIGS[subdomain] || TOOL_CONFIGS.general;
    }
    return TOOL_CONFIGS.general;
  }

  // Extract subdomain from hostname
  const parts = hostname.split('.');

  // Handle different domain structures
  if (parts.length >= 2) {
    const subdomain = parts[0];

    // Check if it's a known tool subdomain
    if (TOOL_CONFIGS[subdomain]) {
      return TOOL_CONFIGS[subdomain];
    }

    // Handle www or main domain
    if (subdomain === 'www' || parts.length === 2) {
      return TOOL_CONFIGS.general;
    }
  }

  // Default to general tool
  return TOOL_CONFIGS.general;
}

/**
 * Get tool configuration for client-side (using window.location)
 */
export function getToolConfigClient(): ToolConfig {
  if (typeof window === 'undefined') {
    return TOOL_CONFIGS.general;
  }

  return getToolConfigFromHostname(window.location.hostname);
}

/**
 * Get all available tool configs (for sitemap, navigation, etc.)
 */
export function getAllToolConfigs(): ToolConfig[] {
  return Object.values(TOOL_CONFIGS);
}

/**
 * Get all tools except the current one (for "Other Tools" section)
 */
export function getOtherTools(currentToolId: string): ToolConfig[] {
  return Object.values(TOOL_CONFIGS).filter(tool => tool.id !== currentToolId);
}
