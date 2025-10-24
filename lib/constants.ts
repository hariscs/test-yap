// Global theme constants for YapPDF.ai
// All colors and design tokens should be imported from here

export const COLORS = {
  // Primary colors
  primary: '#545454',        // Dark Gray - professional, modern, minimalist
  secondary: '#1E293B',      // Slate Blue-Grey - headings, darker backgrounds
  accent: '#10B981',         // Emerald Green - success/confirmation

  // Background colors
  background: '#F8FAFC',     // Soft off-white - main background
  white: '#FFFFFF',

  // Text colors
  textPrimary: '#0F172A',    // Near-black
  textSecondary: '#475569',  // Muted grey-blue

  // UI colors
  border: '#E2E8F0',
  borderHover: '#CBD5E1',

  // State colors
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#545454',

  // Grays
  gray50: '#F8FAFC',
  gray100: '#F1F5F9',
  gray200: '#E2E8F0',
  gray300: '#CBD5E1',
  gray400: '#94A3B8',
  gray500: '#64748B',
  gray600: '#475569',
  gray700: '#334155',
  gray800: '#1E293B',
  gray900: '#0F172A',
} as const;

// Centralized gradient definitions
export const GRADIENTS = {
  // Primary AI gradients
  primary: 'from-purple-600 via-blue-600 to-cyan-600',
  primaryLight: 'from-purple-500 to-blue-500',
  primaryDark: 'from-purple-700 to-blue-700',

  // Secondary gradients
  secondary: 'from-indigo-600 via-purple-600 to-pink-600',

  // Background gradients
  bgLight: 'from-purple-50/50 to-blue-50/50',
  bgDark: 'from-gray-900 via-gray-800 to-gray-900',

  // CTA/Hero gradients
  cta: 'from-purple-600 via-blue-600 to-cyan-600',

  // Card hover gradients
  cardHover: 'from-gray-50 to-gray-100/50',
  cardHoverPurple: 'from-purple-50 to-blue-50',

  // Icon gradients
  iconDark: 'from-gray-800 to-gray-900',
  iconLight: 'from-purple-400 to-blue-400',

  // Text gradients
  textPrimary: 'from-purple-600 to-blue-600',
  textSecondary: 'from-gray-900 via-gray-800 to-gray-900',

  // Badge gradients
  badgeBg: 'from-purple-100 to-blue-100',
  badgeText: 'from-purple-600 to-blue-600',

  // Floating orbs (for backgrounds)
  orbPurple: 'from-purple-400/20 to-pink-400/20',
  orbBlue: 'from-blue-400/20 to-cyan-400/20',
  orbIndigo: 'from-indigo-400/20 to-purple-400/20',
} as const;

export const TOOL_TYPES = {
  legal: {
    name: 'Legal Document Analyzer',
    subdomain: 'legal',
    description: 'Summarize or explain legal documents with clarity',
    url: '/?tool=legal', // Local route for testing
    // url: 'https://legal.yappdf.ai', // Uncomment for production
  },
  policy: {
    name: 'Policy Explainer',
    subdomain: 'policy',
    description: 'Decode insurance and refund policies instantly',
    url: '/?tool=policy',
    // url: 'https://policy.yappdf.ai',
  },
  academic: {
    name: 'Academic Paper Simplifier',
    subdomain: 'academic',
    description: 'Simplify complex research papers',
    url: '/?tool=academic',
    // url: 'https://academic.yappdf.ai',
  },
  resume: {
    name: 'Resume Reviewer',
    subdomain: 'resume',
    description: 'Review or anonymize resumes professionally',
    url: '/?tool=resume',
    // url: 'https://resume.yappdf.ai',
  },
  invoice: {
    name: 'Invoice Data Extractor',
    subdomain: 'invoice',
    description: 'Extract data from invoices and receipts',
    url: '/?tool=invoice',
    // url: 'https://invoice.yappdf.ai',
  },
  privacy: {
    name: 'Privacy Data Detector',
    subdomain: 'privacy',
    description: 'Detect personal or sensitive data in documents',
    url: '/?tool=privacy',
    // url: 'https://privacy.yappdf.ai',
  },
  rewrite: {
    name: 'Text Rewriter',
    subdomain: 'rewrite',
    description: 'Paraphrase or rewrite text professionally',
    url: '/?tool=rewrite',
    // url: 'https://rewrite.yappdf.ai',
  },
  summary: {
    name: 'Document Summarizer',
    subdomain: 'summary',
    description: 'Summarize long PDFs quickly',
    url: '/?tool=summary',
    // url: 'https://summary.yappdf.ai',
  },
  clause: {
    name: 'Clause Finder',
    subdomain: 'clause',
    description: 'Find specific clauses in documents',
    url: '/?tool=clause',
    // url: 'https://clause.yappdf.ai',
  },
  compare: {
    name: 'Document Comparator',
    subdomain: 'compare',
    description: 'Compare two document versions side by side',
    url: '/?tool=compare',
    // url: 'https://compare.yappdf.ai',
  },
} as const;

export const SITE_CONFIG = {
  name: 'YapPDF.ai',
  tagline: 'Because even PDFs love to chat.',
  description: 'Upload any PDF and talk to it instantly. Contracts, research papers, invoices, or resumes — just upload and ask questions. The AI understands your document and gives clear, human-like answers.',
  url: 'https://yappdf.ai',
  ogImage: 'https://yappdf.ai/yap-logo.png',
  logo: '/yap-logo.png',
  email: 'support@yappdf.ai', // Update this with your actual support email
  features: {
    aiPowered: {
      icon: 'Sparkles',
      title: 'AI-Powered Intelligence',
      description: 'Advanced AI models understand context and provide accurate, human-like responses to your questions about any PDF document.',
    },
    instantChat: {
      icon: 'Zap',
      title: 'Instant Answers',
      description: 'Get immediate responses to your questions. No waiting, no complex setup - just upload and start chatting with your documents.',
    },
    secure: {
      icon: 'Lock',
      title: 'Secure Processing',
      description: 'Your documents are processed securely and temporarily. We prioritize your privacy and data security at every step.',
    },
  },
} as const;

export const LEGAL_PAGES = {
  privacy: '/privacy',
  terms: '/terms',
  disclaimer: '/disclaimer',
  contact: '/contact',
  howItWorks: '/how-it-works',
} as const;
