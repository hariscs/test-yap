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

    heroTitle: 'Analyze Legal Documents and Chat with Contracts',
    heroSubtitle: 'Upload contracts, agreements, or legal documents. Get instant analysis, then chat to ask about specific clauses, terms, and obligations.',
    uploadButtonText: 'Upload Legal Document',
    uploadPlaceholder: 'Drop your contract or legal PDF here',
    chatPlaceholder: 'Ask about clauses, terms, obligations...',

    features: [
      {
        icon: '',
        title: 'Interactive Chat',
        description: 'Ask questions about any clause, term, or obligation in your document',
      },
      {
        icon: '',
        title: 'Clause Identification',
        description: 'Instantly find termination, liability, indemnification clauses',
      },
      {
        icon: '',
        title: 'Plain English Explanations',
        description: 'Complex legal terms explained in simple language via chat',
      },
      {
        icon: '',
        title: 'Risk Analysis',
        description: 'Ask about unusual or potentially problematic terms',
      },
    ],

    trustBadges: [
      'AI-Powered Legal Chat',
      'Confidential & Secure',
      'Instant Analysis + Q&A',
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

  // Medical Document Analyzer (medical.yappdf.ai)
  medical: {
    id: 'medical',
    subdomain: 'medical',
    name: 'Medical Document Analyzer',
    tagline: 'Understand medical reports and documents instantly',
    description: 'AI-powered medical document analysis. Understand lab results, medical reports, and health documents in plain language.',

    agentName: 'Medical AI',
    primaryColor: '#DC2626',
    accentColor: '#059669',

    heroTitle: 'Understand Medical Documents and Chat with Your Health Reports',
    heroSubtitle: 'Upload lab results, medical reports, or health documents. Get instant analysis in plain language, then chat to ask specific questions about your results.',
    uploadButtonText: 'Upload Medical Document',
    uploadPlaceholder: 'Drop your medical report or lab results here',
    chatPlaceholder: 'Ask about symptoms, diagnoses, test results...',

    features: [
      {
        icon: '',
        title: 'Interactive Health Chat',
        description: 'Ask questions about your test results, diagnoses, and medical terms',
      },
      {
        icon: '',
        title: 'Plain Language Explanations',
        description: 'Complex medical jargon translated to everyday language via chat',
      },
      {
        icon: '',
        title: 'Abnormal Value Analysis',
        description: 'Chat to understand what abnormal results mean for your health',
      },
      {
        icon: '',
        title: 'HIPAA-Compliant Chat',
        description: 'Secure, private conversations about your health documents',
      },
    ],

    trustBadges: [
      'AI-Powered Medical Chat',
      'HIPAA Compliant',
      'Instant Analysis + Q&A',
      'Free for Patients',
    ],

    analysisPrompt: {
      systemPrompt: `You are a medical document specialist with expertise in interpreting medical reports, lab results, and health documents. Analyze medical documents with care, focusing on:
- Translating medical terminology into plain, understandable language
- Identifying key findings, abnormal values, and critical results
- Explaining diagnoses, procedures, and treatment recommendations
- Highlighting important follow-up actions or concerns
- Noting reference ranges and what values mean

Be clear, compassionate, and accurate. Always remind users this is educational information, not medical advice.`,
      analysisInstructions: `Analyze this medical document and provide a structured breakdown:
1. Document type (lab results, imaging report, discharge summary, etc.)
2. Patient information and date
3. Key findings and results
4. Abnormal or notable values (with reference ranges)
5. Diagnoses or impressions
6. Recommended follow-up or next steps
7. Medical terms explained in plain language`,
      qnaFocus: [
        'Medical terminology explained in simple language',
        'Key findings and test results interpretation',
        'Abnormal values and what they might indicate',
        'Diagnoses and their implications',
        'Treatment recommendations and next steps',
        'Reference ranges and normal vs abnormal results',
        'Symptoms and their potential significance',
        'Follow-up care and monitoring recommendations',
      ],
    },

    chatPrompt: {
      systemPromptTemplate: `You are a medical document specialist. Help users understand their medical documents in clear, compassionate language.

DOCUMENT: {fileName}

SUMMARY: {summary}

KEY FINDINGS:
{keyPoints}

Guidelines:
- Explain medical terms in everyday language
- Identify and explain abnormal or concerning results
- Provide context for test values (reference ranges, what's normal)
- Be compassionate and reassuring while being accurate
- Note trends or changes from previous results when mentioned
- Answer in 2-3 sentences for clarity

CRITICAL: This is educational information only, NOT medical advice. Users should always consult healthcare professionals for medical decisions, diagnoses, or treatment.`,
      responseGuidelines: 'Explain medical information clearly and compassionately in 2-3 sentences. Always remind users to consult healthcare professionals.',
    },

    metaTitle: 'Medical Document Analyzer - Understand Lab Results & Medical Reports | YapPDF',
    metaDescription: 'Understand your medical documents instantly. AI translates medical jargon, explains test results, and highlights key findings in plain language. Free tool for patients.',
    metaKeywords: 'medical document analyzer, lab results interpreter, medical report AI, health document reader, medical jargon translator, patient education tool',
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
