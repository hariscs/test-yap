/**
 * Legal Content Configuration System
 *
 * Defines legal pages content for each tool.
 * US-focused with GDPR compliance elements for EU users.
 */

export interface LegalContent {
  // Privacy Policy
  privacy: {
    lastUpdated: string;
    introduction: string;
    dataCollection: string[];
    dataUsage: string[];
    dataStorage: string;
    dataSharing: string;
    userRights: string[];
    cookies: string;
    gdprCompliance: string;
    contactInfo: string;
  };

  // Terms of Service
  terms: {
    lastUpdated: string;
    introduction: string;
    serviceDescription: string;
    userResponsibilities: string[];
    prohibitedUses: string[];
    intellectualProperty: string;
    limitationOfLiability: string;
    disclaimer: string;
    termination: string;
    governingLaw: string;
    changes: string;
  };

  // How It Works
  howItWorks: {
    introduction: string;
    steps: {
      number: number;
      title: string;
      description: string;
      icon: string;
    }[];
    technicalDetails: string;
    security: string;
    limitations: string;
  };

  // Disclaimer
  disclaimer: {
    introduction: string;
    noWarranty: string;
    accuracyLimitation: string;
    professionalAdviceWarning: string;
    liabilityLimitation: string;
    externalLinks: string;
  };

  // Contact
  contact: {
    introduction: string;
    email: string;
    responseTime: string;
    supportedIssues: string[];
  };

  // About
  about: {
    introduction: string;
    mission: string;
    whatWeDo: string;
    whyWeExist: string;
    whoItsFor: string[];
    features: string[];
    commitment: string;
  };
}

export const LEGAL_CONTENT: Record<string, LegalContent> = {
  general: {
    privacy: {
      lastUpdated: "October 25, 2025",
      introduction: "At YapPDF.ai, we respect your privacy. This policy explains how we collect, use, and protect your information when you use our free PDF chat service.",
      dataCollection: [
        "Email address and name (via Google Sign-In)",
        "Profile picture (via Google Sign-In)",
        "PDF file names and sizes (not the content)",
        "Usage statistics (number of PDFs analyzed, timestamps)",
        "IP address and browser information (for security)",
      ],
      dataUsage: [
        "To provide and improve our AI-powered PDF analysis service",
        "To enforce daily usage limits (1 PDF per day per user)",
        "To prevent abuse and ensure fair usage",
        "To communicate important service updates",
        "To analyze aggregate usage patterns (anonymized)",
      ],
      dataStorage: "Your PDF content is processed in real-time and NOT permanently stored on our servers. We only cache analysis results temporarily (60 minutes) to improve performance. Your files are automatically deleted after processing.",
      dataSharing: "We DO NOT sell, rent, or share your personal information with third parties. Your PDF content is processed using Anthropic's Claude API under their data processing terms. We use Google Firebase for authentication and usage tracking.",
      userRights: [
        "Access your data: Contact us to request a copy of your data",
        "Delete your data: Request account and data deletion at any time",
        "Export your data: Download your usage history in JSON format",
        "Opt-out: Stop using the service at any time",
        "Right to be forgotten (GDPR): EU users can request complete data deletion",
      ],
      cookies: "We use essential cookies for authentication and session management. We also use Google Analytics cookies to understand how users interact with our site. You can disable non-essential cookies via our cookie consent banner.",
      gdprCompliance: "For EU users: We comply with GDPR requirements. Your data is processed lawfully with your consent. You have the right to access, rectify, erase, restrict processing, data portability, and object to processing. To exercise these rights, contact us at privacy@yappdf.ai.",
      contactInfo: "For privacy concerns, email: privacy@yappdf.ai",
    },

    terms: {
      lastUpdated: "October 25, 2025",
      introduction: "Welcome to YapPDF.ai. By using our service, you agree to these Terms of Service. Please read them carefully.",
      serviceDescription: "YapPDF.ai is a free AI-powered PDF analysis tool. We provide instant summaries, answer questions about your PDFs, and help you understand documents using artificial intelligence. The service is provided \"as-is\" with a daily limit of 1 PDF analysis per user.",
      userResponsibilities: [
        "You must be at least 13 years old to use this service",
        "You must have rights to the PDFs you upload",
        "You are responsible for the content you upload",
        "You must not upload illegal, harmful, or offensive content",
        "You must not attempt to abuse or circumvent usage limits",
      ],
      prohibitedUses: [
        "Uploading malware, viruses, or malicious files",
        "Uploading copyrighted content without permission",
        "Using automated bots or scripts to abuse the service",
        "Attempting to reverse engineer or hack the service",
        "Using the service for illegal activities",
        "Creating multiple accounts to bypass daily limits",
      ],
      intellectualProperty: "YapPDF.ai and all related trademarks, logos, and content are owned by us. The AI-generated analysis results are provided to you for personal use. You retain ownership of your uploaded PDFs.",
      limitationOfLiability: "YapPDF.ai is provided \"as-is\" without warranties. We are not liable for any damages arising from use of the service, including but not limited to data loss, inaccurate AI responses, or service interruptions. Maximum liability is limited to $100.",
      disclaimer: "Our AI service may make mistakes. Do not rely solely on AI-generated responses for critical decisions. Always verify important information. We are not responsible for decisions made based on AI analysis.",
      termination: "We reserve the right to terminate or suspend access to users who violate these terms, abuse the service, or engage in harmful activities. You can terminate your account at any time by contacting us.",
      governingLaw: "These terms are governed by the laws of the United States. Any disputes will be resolved in US courts.",
      changes: "We may update these terms at any time. Continued use of the service after changes constitutes acceptance of new terms. We will notify users of significant changes via email.",
    },

    howItWorks: {
      introduction: "YapPDF.ai uses advanced AI to analyze your PDFs and answer questions. Here's how it works:",
      steps: [
        {
          number: 1,
          title: "Sign In with Google",
          description: "Securely sign in using your Google account. We use Google authentication to ensure security and prevent abuse.",
          icon: "",
        },
        {
          number: 2,
          title: "Upload Your PDF",
          description: "Upload any PDF (max 2MB, 3 pages). We support contracts, reports, articles, resumes, and more.",
          icon: "",
        },
        {
          number: 3,
          title: "AI Analysis",
          description: "Our AI (Claude 3.5 Haiku) reads your document, generates a summary, extracts key points, and creates suggested questions.",
          icon: "",
        },
        {
          number: 4,
          title: "Ask Questions",
          description: "Chat with your PDF! Ask anything about the content. Get instant, intelligent answers in plain English.",
          icon: "",
        },
      ],
      technicalDetails: "We use Anthropic's Claude 3.5 Haiku model for AI processing. PDFs are extracted using PDF.js in your browser. Text is sent securely to Claude's API for analysis. Results are cached for 60 minutes for faster responses.",
      security: "Your PDFs are processed securely and never permanently stored. We use Google Firebase for authentication. All data transmission is encrypted using HTTPS. We follow industry best practices for data security.",
      limitations: "Free tier: 1 PDF per day (resets at midnight UTC), 2MB max file size, 3 pages max, text-based PDFs only (no scanned images). AI may make mistakes - always verify important information.",
    },

    disclaimer: {
      introduction: "Important disclaimers about using YapPDF.ai:",
      noWarranty: "YapPDF.ai is provided \"as-is\" without any warranties, express or implied. We do not guarantee accuracy, reliability, or availability of the service.",
      accuracyLimitation: "AI-generated analysis may contain errors, inaccuracies, or misinterpretations. Our AI reads PDFs and provides responses based on its training, but it is not perfect. Always verify critical information independently.",
      professionalAdviceWarning: "YapPDF.ai is a general-purpose tool and NOT a substitute for professional advice. Do not use it for legal, medical, financial, or other professional decisions. Consult qualified professionals for expert guidance.",
      liabilityLimitation: "We are not liable for any decisions made based on AI analysis. You use the service at your own risk. We are not responsible for data loss, inaccurate responses, or any damages arising from service use.",
      externalLinks: "Our website may contain links to external sites. We are not responsible for the content or privacy practices of third-party websites.",
    },

    contact: {
      introduction: "Have questions or need support? We're here to help!",
      email: "support@yappdf.ai",
      responseTime: "We typically respond within 24-48 hours during business days.",
      supportedIssues: [
        "Technical issues or bugs",
        "Account or authentication problems",
        "Privacy or data deletion requests",
        "Feature requests or feedback",
        "General questions about the service",
        "Partnership or collaboration inquiries",
      ],
    },

    about: {
      introduction: "Chat with Your PDFs Like Never Before",
      mission: "Making every PDF document instantly understandable through AI.",
      whatWeDo: "We use cutting-edge AI to analyze your PDFs and provide instant answers. Upload any document, ask questions in plain English, and get accurate insights in seconds.",
      whyWeExist: "Reading through long PDFs is time-consuming and tedious. We built this tool so you can quickly find the information you need, understand complex documents, and save hours of reading time.",
      whoItsFor: [
        "Students analyzing research papers and textbooks",
        "Professionals reviewing contracts and reports",
        "Researchers exploring academic literature",
        "Anyone who needs to quickly understand PDF documents",
      ],
      features: [
        "Instant AI-powered document summaries",
        "Interactive Q&A with your PDFs",
        "Key insights extraction",
        "100% free with daily usage limits",
        "Secure and private document processing",
      ],
      commitment: "We are committed to providing a free, accessible, and privacy-focused PDF analysis tool. Your documents are processed securely and never permanently stored. We believe in making AI technology available to everyone, regardless of their budget.",
    },
  },

  legal: {
    privacy: {
      lastUpdated: "October 25, 2025",
      introduction: "At Legal Clause Finder (YapPDF.ai), we understand the sensitive nature of legal documents. This policy explains how we protect your confidential information.",
      dataCollection: [
        "Email address and name (via Google Sign-In)",
        "Profile picture (via Google Sign-In)",
        "Legal document file names and sizes (not the content)",
        "Usage statistics (number of documents analyzed, timestamps)",
        "IP address and browser information (for security)",
      ],
      dataUsage: [
        "To provide AI-powered legal document analysis",
        "To enforce daily usage limits (1 legal document per day per user)",
        "To prevent abuse and unauthorized access",
        "To communicate service updates relevant to legal professionals",
        "To improve our legal document analysis capabilities",
      ],
      dataStorage: "Your legal documents are processed in real-time and NEVER stored on our servers. We understand attorney-client privilege and confidentiality. Document content is immediately discarded after analysis. Only file names and timestamps are logged for usage tracking.",
      dataSharing: "We DO NOT share your legal documents with anyone. Documents are processed using Anthropic's Claude API under strict confidentiality terms. We do not use your documents to train AI models. Your client confidentiality is paramount.",
      userRights: [
        "Access your data: Request a copy of usage logs (no document content stored)",
        "Delete your data: Request complete account deletion",
        "Export your data: Download usage history",
        "Confidentiality: We never disclose document names or content",
        "Right to be forgotten (GDPR): EU users can request complete data deletion",
      ],
      cookies: "We use essential cookies for authentication only. No third-party advertising cookies. No tracking cookies. Only Google Analytics for aggregate usage (anonymized).",
      gdprCompliance: "For EU legal professionals: Full GDPR compliance. Your data is processed with explicit consent. Legal basis: Performance of contract. Data retention: Minimal (usage logs only, no document content). Exercise your rights by contacting privacy@yappdf.ai.",
      contactInfo: "For privacy concerns related to legal documents: privacy@yappdf.ai",
    },

    terms: {
      lastUpdated: "October 25, 2025",
      introduction: "Welcome to Legal Clause Finder by YapPDF.ai. These terms govern your use of our legal document analysis tool.",
      serviceDescription: "Legal Clause Finder is an AI-powered tool designed to help legal professionals identify clauses, understand contract terms, and analyze legal documents. It is NOT a substitute for legal advice from licensed attorneys. Free tier: 1 legal document per day.",
      userResponsibilities: [
        "You must have authorization to upload legal documents",
        "You are responsible for maintaining client confidentiality",
        "You must not upload privileged documents without proper safeguards",
        "You must verify all AI-generated analysis independently",
        "You must comply with bar association rules regarding technology use",
      ],
      prohibitedUses: [
        "Uploading documents you don't have authorization to access",
        "Using AI analysis as sole basis for legal advice",
        "Violating attorney-client privilege or work product doctrine",
        "Sharing access with unauthorized individuals",
        "Using for illegal activities or unethical legal practices",
      ],
      intellectualProperty: "Legal Clause Finder and all trademarks are our property. AI-generated analysis is provided for your professional use. You retain all rights to your uploaded documents.",
      limitationOfLiability: "LEGAL CLAUSE FINDER IS NOT A LAW FIRM. WE DO NOT PROVIDE LEGAL ADVICE. AI analysis may contain errors. We are not liable for any damages arising from reliance on AI-generated analysis. Maximum liability: $100. Always consult licensed attorneys for legal decisions.",
      disclaimer: "This tool is for informational purposes only. AI may misinterpret legal language, miss critical clauses, or provide incorrect analysis. Do not rely on AI for legal advice. Always have documents reviewed by qualified legal counsel.",
      termination: "We reserve the right to terminate access for violations of these terms or misuse of legal analysis features. You may cancel at any time.",
      governingLaw: "Governed by US law. Disputes resolved in US courts.",
      changes: "We may update these terms. Continued use constitutes acceptance. Major changes will be communicated via email.",
    },

    howItWorks: {
      introduction: "Legal Clause Finder uses AI to analyze legal documents and identify key clauses. Here's how it protects your confidentiality:",
      steps: [
        {
          number: 1,
          title: "Secure Sign In",
          description: "Sign in with Google. Your authentication is secure and separate from document processing.",
          icon: "",
        },
        {
          number: 2,
          title: "Upload Legal Document",
          description: "Upload contracts, agreements, or legal documents (max 2MB, 3 pages). Processing happens in real-time with no storage.",
          icon: "",
        },
        {
          number: 3,
          title: "AI Legal Analysis",
          description: "Our AI specializes in legal documents. It identifies clauses (termination, liability, indemnification), explains terms, and flags unusual provisions.",
          icon: "",
        },
        {
          number: 4,
          title: "Ask Legal Questions",
          description: "Ask about specific clauses, obligations, or terms. Get analysis in plain English while maintaining legal precision.",
          icon: "",
        },
      ],
      technicalDetails: "Uses Claude 3.5 Haiku with legal-specific prompts. Documents processed in-memory only. No disk storage. Results cached for 60 minutes (session only). All communication encrypted (HTTPS).",
      security: "Legal documents are NEVER stored permanently. Processed in real-time and immediately discarded. We understand attorney-client privilege. Your confidential documents remain confidential. Zero-storage policy for document content.",
      limitations: "Free tier: 1 legal document/day, 2MB max, 3 pages max. AI is NOT a lawyer. Always verify analysis with legal counsel. Not a substitute for professional legal review.",
    },

    disclaimer: {
      introduction: "CRITICAL LEGAL DISCLAIMERS - READ CAREFULLY:",
      noWarranty: "Legal Clause Finder is provided \"as-is\" with NO WARRANTIES. We do not guarantee accuracy of legal analysis. AI may make mistakes in interpreting legal language.",
      accuracyLimitation: "AI-GENERATED LEGAL ANALYSIS MAY BE INCORRECT. Do not rely solely on AI for legal decisions. AI may misinterpret clauses, miss critical terms, or provide inaccurate analysis. Always verify with licensed attorneys.",
      professionalAdviceWarning: "THIS IS NOT LEGAL ADVICE. Legal Clause Finder is a document analysis tool, not a law firm. We do not provide legal advice. Do not make legal decisions based on AI analysis. Consult licensed attorneys for legal advice. We are not liable for legal consequences of relying on this tool.",
      liabilityLimitation: "WE ARE NOT LIABLE FOR ANY LEGAL DAMAGES. This includes but not limited to missed deadlines, incorrect contract interpretation, overlooked clauses, or adverse legal outcomes. Use at your own risk. Maximum liability: $100.",
      externalLinks: "Links to external legal resources are for convenience only. We do not endorse or guarantee accuracy of external content.",
    },

    contact: {
      introduction: "Questions about legal document analysis? Contact us:",
      email: "legal-support@yappdf.ai",
      responseTime: "We respond within 24-48 hours for technical issues. For legal emergencies, consult a licensed attorney immediately - we cannot provide urgent legal support.",
      supportedIssues: [
        "Technical issues with document upload or analysis",
        "Questions about our legal document analysis features",
        "Privacy concerns regarding legal documents",
        "Feature requests for legal professionals",
        "General inquiries (non-urgent)",
        "Partnership or enterprise licensing",
      ],
    },

    about: {
      introduction: "Understand Legal Documents in Seconds",
      mission: "Making legal documents accessible to everyone through AI-powered analysis.",
      whatWeDo: "We use advanced AI to analyze legal PDFs, extract key clauses, and explain complex legal language in plain English. Upload any contract or agreement and get instant insights.",
      whyWeExist: "Legal documents are complex and time-consuming to review. We built this tool so you can quickly understand obligations, identify red flags, and make informed decisions without spending hours on dense legal text.",
      whoItsFor: [
        "Legal professionals reviewing contracts quickly",
        "Business owners analyzing partnership agreements",
        "Freelancers reviewing client contracts",
        "Individuals understanding rental agreements, employment contracts, or Terms of Service",
        "Anyone who needs to understand legal documents without hiring a lawyer for every review",
      ],
      features: [
        "AI-powered legal document analysis",
        "Clause identification and extraction",
        "Plain English explanations of legal terms",
        "Key obligations and deadlines highlighting",
        "100% free with daily usage limits",
        "Secure processing - documents never stored permanently",
      ],
      commitment: "We are committed to making legal document analysis accessible and affordable. However, this tool is NOT a substitute for professional legal advice. Always consult with a licensed attorney for important legal matters. We prioritize your privacy - legal documents are processed in real-time and immediately discarded.",
    },
  },
};

/**
 * Get legal content based on tool subdomain
 */
export function getLegalContent(toolId: string): LegalContent {
  return LEGAL_CONTENT[toolId] || LEGAL_CONTENT.general;
}
