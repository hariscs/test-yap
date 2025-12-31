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
    security: string[];
    limitations: string[];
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
        "PDF file names and sizes (not the content)",
        "Usage statistics (number of PDFs analyzed, timestamps)",
         
      ],
      dataUsage: [
        "To provide and improve our AI-powered PDF analysis service",
        "To prevent abuse and ensure fair usage",
        "To communicate important service updates",
        "To analyze aggregate usage patterns (anonymized)",
      ],
      dataStorage: "Your PDF content is processed in real-time and  not permanently stored on our servers. We only cache analysis results temporarily (60 minutes) to improve performance. Your files are automatically deleted after processing.",
      dataSharing: "We do  not sell, rent, or share your personal information with third parties. Your PDF content is processed using Anthropic's Claude API under their data processing terms.",
      userRights: [
        "Access your data: Contact us to request a copy of your data",
        "Delete your data: Request account and data deletion at any time",
        "Export your data: Download your usage history in JSON format",
        "Opt-out: Stop using the service at any time",
        "Right to be forgotten (GDPR): EU users can request complete data deletion",
      ],
      cookies: "We use essential cookies for   session management. We also use Google Analytics cookies to understand how users interact with our site. You can disable non-essential cookies via our cookie consent banner.",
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
        "You must  not upload illegal, harmful, or offensive content",
        "You must  not attempt to abuse or circumvent usage limits",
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
      limitationOfLiability: "YapPDF.ai is provided \"as-is\" without warranties. We are  not liable for any damages arising from use of the service, including but  not limited to data loss, inaccurate AI responses, or service interruptions. Maximum liability is limited to $100.",
      disclaimer: "Our AI service may make mistakes. Do  not rely solely on AI-generated responses for critical decisions. Always verify important information. We are  not responsible for decisions made based on AI analysis.",
      termination: "We reserve the right to terminate or suspend access to users who violate these terms, abuse the service, or engage in harmful activities. You can terminate your account at any time by contacting us.",
      governingLaw: "These terms are governed by the laws of the United States. Any disputes will be resolved in US courts.",
      changes: "We may update these terms at any time. Continued use of the service after changes constitutes acceptance of new terms. We will notify users of significant changes via email.",
    },

    howItWorks: {
      introduction: "YapPDF.ai lets you upload a PDF and chat with it to get summaries, answers, and key insights in seconds.",
      steps: [
        {
          number: 1,
          title: "Upload Your PDF",
          description: "Upload any PDF document (max 2MB, 3 pages). We support contracts, reports, articles, resumes, and more.",
          icon: "",
        },
        {
          number: 2,
          title: "AI Analyzes Your PDF",
          description: "Our AI (Claude 3.5 Haiku) reads your document, generates a summary, extracts key points, and creates suggested questions.",
          icon: "",
        },
        {
          number: 3,
          title: "Chat With Your PDF",
          description: "Ask anything about the content. Get instant, accurate answers in plain English.",
          icon: "",
        },
      ],
      technicalDetails: "We use Anthropic's Claude 3.5 Haiku model for AI processing. PDFs are extracted using PDF.js in your browser. Text is sent securely to Claude's API for analysis. Results are cached for 60 minutes for quickly responses.",
      security: [
        "Your PDFs are securely handled and never permanently stored.",
         "All data transmission is encrypted using HTTPS.",
         "We follow industry best practices for data security.",
      ],
      limitations: [
        "File size limit: Maximum 2MB",
        "Page limit: Up to 3 pages per PDF",
        "Supported files: Text-based PDFs only (no scanned images)",
      ]
      
    },

    disclaimer: {
      introduction: "Important disclaimers about using YapPDF.ai: Please read this disclaimer carefully before using our service. By accessing or using YapPDF.ai, you acknowledge that you have read, understood, and agree to be bound by the following terms.",
      noWarranty: "YapPDF.ai is provided without any warranties, express or implied. We do  not guarantee accuracy, reliability, or availability of the service.",
      accuracyLimitation: "AI-generated analysis may contain errors, inaccuracies, or misinterpretations. Our AI reads PDFs and provides responses based on its training, but it is  not perfect. Always verify critical information independently.",
      professionalAdviceWarning: "YapPDF.ai is a general-purpose tool and  not a substitute for professional advice. Do  not use it for legal, medical, financial, or other professional decisions. Consult qualified professionals for expert guidance.",
      liabilityLimitation: "We are  not liable for any decisions made based on AI analysis. You use the service at your own risk. We are  not responsible for data loss, inaccurate responses, or any damages arising from service use.",
      externalLinks: "Our website may contain links to external sites. We are  not responsible for the content or privacy practices of third-party websites.",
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
      introduction: "Chat With AI Tool, Summarize, and Analyze PDF Documents",
      mission: "Helping users turn complex PDF files into clear answers using AI.",
      whatWeDo: "YapPDF.ai lets you upload any PDF and interact with it using AI. Ask questions in plain English, generate instant summaries, and extract key information from documents like reports, contracts, and research papers  all in seconds and without signups.",
      whyWeExist: "Reading through long PDFs is time-consuming and tedious. We built YapPDF.ai to remove the need for manual searching by letting you chat directly with your documents and get precise answers instantly.",
      whoItsFor: [
        "Students summarizing textbooks and research PDFs",
        "Professionals reviewing reports, proposals, and contracts faster",
        "Researchers extracting insights from academic papers",
        "Educators preparing notes from PDF documents",
        "Anyone who wants quick answers from PDF files",
      ],
      features: [
        "Instant AI-generated document summaries",
        "Interactive Q&A with your PDFs",
        "Extract key points  and important data from PDFs",
        "100% free with daily usage limits",
        "No signup required to get started",
        "Secure and private document processing",
      ],
      commitment: "We are committed to providing a free, simple, and privacy-focused AI PDF chat tool. Your documents are processed securely and never permanently stored.  Our goal is to make AI-powered PDF analysis accessible to everyone, without barriers or hidden costs.",
    },
  },

  legal: {
    privacy: {
      lastUpdated: "October 25, 2025",
      introduction: "At Legal Clause Finder (YapPDF.ai), we understand the sensitive nature of legal documents. This policy explains how we protect your confidential information.",
      dataCollection: [
        "Legal document file names and sizes (not the content)",
        "Usage statistics (number of documents analyzed, timestamps)",
         
      ],
      dataUsage: [
        "To provide AI-powered legal document analysis",
        "To prevent abuse and unauthorized access",
        "To communicate service updates relevant to legal professionals",
        "To improve our legal document analysis capabilities",
      ],
      dataStorage: "Your legal documents are processed in real-time and never stored on our servers. We understand attorney-client privilege and confidentiality. Document content is immediately discarded after analysis. Only file names and timestamps are logged for usage tracking.",
      dataSharing: "We DO  not share your legal documents with anyone. Documents are processed using Anthropic's Claude API under strict confidentiality terms. We do  not use your documents to train AI models. Your client confidentiality is paramount.",
      userRights: [
        "Access your data: Request a copy of usage logs (no document content stored)",
        "Delete your data: Request complete account deletion",
        "Export your data: Download usage history",
        "Confidentiality: We never disclose document names or content",
        "Right to be forgotten (GDPR): EU users can request complete data deletion",
      ],
      cookies: "We use essential cookies for authentication only. No third-party advertising cookies. No tracking cookies. Only Google Analytics for aggregate usage (anonymized).",
      gdprCompliance: "For EU legal professionals Full GDPR compliance. Your data is processed with explicit consent. Legal basis Performance of contract. Data retention Minimal (usage logs only, no document content). Exercise your rights by contacting privacy@yappdf.ai.",
      contactInfo: "For privacy concerns related to legal documents: privacy@yappdf.ai",
    },

    terms: {
      lastUpdated: "October 25, 2025",
      introduction: "Welcome to Legal Clause Finder by YapPDF.ai. These terms govern your use of our legal document analysis and chat tool.",
      serviceDescription: "Legal Clause Finder is an AI-powered tool designed to help legal professionals analyze documents and chat with contracts. Upload documents for instant analysis, then use interactive chat to ask about specific clauses, terms, and obligations. It is  not a substitute for legal advice from licensed attorneys.",
      userResponsibilities: [
        "You must have authorization to upload legal documents",
        "You are responsible for maintaining client confidentiality",
        "You must  not upload privileged documents without proper safeguards",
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
      limitationOfLiability: "Legal Clause Finder is  not a law firm. We do  not provide legal advice. AI analysis may contain errors. We are  not liable for any damages arising from reliance on AI-generated analysis.",
      disclaimer: "This tool is for informational purposes only. AI may misinterpret legal language, miss critical clauses, or provide incorrect analysis. Do  not rely on AI for legal advice. Always have documents reviewed by qualified legal counsel.",
      termination: "We reserve the right to terminate access for violations of these terms or misuse of legal analysis features. You may cancel at any time.",
      governingLaw: "Governed by US law. Disputes resolved in US courts.",
      changes: "We may update these terms. Continued use constitutes acceptance. Major changes will be communicated via email.",
    },

    howItWorks: {
      introduction: "Legal Clause Finder uses AI to analyze legal documents and provide interactive chat for Q&A. Here's how it works:",
      steps: [
        {
          number: 1,
          title: "Upload Legal Document",
          description: "Upload contracts, agreements, or legal documents (max 2MB, 3 pages). Processing happens in real-time with no storage.",
          icon: "",
        },
        {
          number: 2,
          title: "Get Instant Analysis",
          description: "Our AI specializes in legal documents. It identifies clauses (termination, liability, indemnification), explains terms, and flags unusual provisions.",
          icon: "",
        },
        {
          number: 3,
          title: "Chat with Your Contract",
          description: "Use the interactive chat to ask questions about specific clauses, obligations, deadlines, or terms. Get instant answers in plain English while maintaining legal precision.",
          icon: "",
        },
      ],
      technicalDetails: "Uses Groq's LLaMA model with legal-specific prompts. Documents processed in-memory only. No disk storage. All communication encrypted (HTTPS).",
      security: [
        "Your PDFs are securely handled and never permanently stored.",
         "All data transmission is encrypted using HTTPS.",
         "We follow industry best practices for data security.",
      ],
      limitations: [
        "File size limit: Maximum 2MB",
        "Page limit: Up to 3 pages per PDF",
        "Supported files: Text-based PDFs only (no scanned images)",
      ]
    },

    disclaimer: {
      introduction: "The following information outlines important limitations and responsibilities associated with using this service. By continuing, you acknowledge that results may vary and that all outputs should be independently reviewed before relying on them for decisions or actions.",
      noWarranty: "Legal Clause Finder is provided \"as-is\" with NO WARRANTIES. We do  not guarantee accuracy of legal analysis. AI may make mistakes in interpreting legal language.",
      accuracyLimitation: "Do  not rely solely on AI for legal decisions. AI may misinterpret clauses, miss critical terms, or provide inaccurate analysis. Always verify with licensed attorneys.",
      professionalAdviceWarning: "THIS IS  not legal advice. Legal Clause Finder is a document analysis tool,  not a law firm. We do  not provide legal advice. Do  not make legal decisions based on AI analysis. Consult licensed attorneys for legal advice. We are  not liable for legal consequences of relying on this tool.",
      liabilityLimitation: " This includes but  not limited to missed deadlines, incorrect contract interpretation, overlooked clauses, or adverse legal outcomes. Use at your own risk.",
      externalLinks: "Links to external legal resources are for convenience only. We do  not endorse or guarantee accuracy of external content.",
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
      mission: "Making complex legal documents easy to understand for everyone.",
      whatWeDo: "Upload a legal PDF to extract clauses and get plain-English explanations of contracts and agreements.",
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
        "Automatic clause identification and extraction",
        "Plain English explanations of legal terms",
        "Highlights key obligations, risks, and deadlines",
        "100% free to use with daily limits",
        "Secure handling - documents are never permanently stored",
      ],
      commitment: "We are committed to making legal document analysis accessible and affordable for everyone. However, Legal Clause Finder is  not a substitute for professional legal advice. Always consult with a licensed attorney for important legal matters. Your privacy is our priority - legal documents are processed securely in real-time.",
    },
  },

  medical: {
    privacy: {
      lastUpdated: "October 25, 2025",
      introduction: "At Medical Document Analyzer (YapPDF.ai), we take your health information privacy seriously. This policy explains how we handle medical documents and protect your sensitive health data.",
      dataCollection: [
        "Medical document file names and sizes (not the content)",
        "Usage statistics (number of documents analyzed, timestamps)",
         
      ],
      dataUsage: [
        "To provide AI-powered medical document analysis",
        "To prevent abuse and ensure system availability",
        "To communicate service updates or security issues",
        "To analyze aggregate usage patterns (anonymized)",
      ],
      dataStorage: "We do  not store your medical documents. They are processed in real-time and immediately discarded. Only metadata (file name, size, analysis timestamp) is logged. Your actual medical information never touches our servers permanently.",
      dataSharing: "We never share your medical documents with third parties. Your health information is processed solely for providing the analysis service and is immediately deleted. We do  not sell, rent, or share your medical data with anyone.",
      userRights: [
        "Request a copy of your data",
        "Opt-out of email communications",
        "Report privacy concerns to support@yappdf.ai",
      ],
      cookies: "We use essential cookies for   session management. No tracking cookies are used. We do  not use cookies to track your medical information.",
      gdprCompliance: "For EU users: You have the right to data portability, the right to be forgotten, and the right to restrict processing under GDPR. Contact us to exercise these rights.",
      contactInfo: "For privacy questions or health data concerns, contact: medical-privacy@yappdf.ai",
    },

    terms: {
      lastUpdated: "October 25, 2025",
      introduction: "These Terms of Service govern your use of Medical Document Analyzer, a specialized tool by YapPDF.ai for analyzing medical reports and chatting with health documents.",
      serviceDescription: "Medical Document Analyzer is a free AI-powered tool that helps you understand medical documents through instant analysis and interactive chat. Upload documents for plain language summaries, then use chat to ask specific questions about your results, test values, diagnoses, and medical terms. This service is educational only and  not medical advice.  ",
      userResponsibilities: [
        "You are responsible for the accuracy of uploaded medical documents",
        "You must have legal right to upload and analyze the medical documents you submit",
        "You understand this is an educational tool,  not medical advice or diagnosis",
        "You will consult qualified healthcare professionals for all medical decisions",
        "You will  not use this service for emergency medical situations",
      ],
      prohibitedUses: [
        "Do  not use for medical emergencies, seek immediate medical attention",
        "Do  not rely on this analysis for medical diagnoses or treatment decisions",
        "Do  not upload documents you don't have permission to analyze",
        "Do  not use to circumvent professional medical consultations",
        "Do  not attempt to exceed daily limits through multiple accounts",
        "Do  not upload documents containing others' health information without consent",
      ],
      intellectualProperty: "The AI analysis and insights generated are provided for your personal, non-commercial use. You retain rights to your uploaded documents. We claim no ownership of your medical information.",
      limitationOfLiability: " This service is  not a substitute for professional medical advice, diagnosis, or treatment. We are  not liable for any medical decisions made based on our analysis.  always consult qualified healthcare professionals.",
      disclaimer: "This service is provided without warranties. We do  not guarantee medical accuracy. AI analysis may contain errors or misinterpretations. never rely solely on this tool for health decisions. For serious medical concerns, consult licensed healthcare providers immediately.",
      termination: "We reserve the right to terminate access for users who violate terms, attempt to misuse the service, or use the service for prohibited purposes. You may delete your account at any time.",
      governingLaw: "These terms are governed by United States law. HIPAA Notice: While we handle health information securely, we are  not a covered entity under HIPAA. This service does  not create a patient-provider relationship.",
      changes: "We may update these terms with 30 days notice. Continued use after changes constitutes acceptance. For medical documents, we will notify users of any changes affecting health data handling.",
    },

    howItWorks: {
      introduction: "Medical Document Analyzer uses AI to analyze health documents and provide interactive chat for medical Q&A. Translate complex medical terminology into clear language.",
      steps: [
        {
          number: 1,
          title: "Upload Your Medical Document",
          description: "Upload lab results, imaging reports, discharge summaries, or any medical PDF (max 2MB, 3 pages). Your document is processed securely and immediately deleted after analysis.",
          icon: "",
        },
        {
          number: 2,
          title: "AI Analyzes Medical Content",
          description: "Our AI reads the document, identifies key findings, abnormal values, diagnoses, and medical terminology. It understands medical context and reference ranges.",
          icon: "",
        },
        {
          number: 3,
          title: "Chat with Your Health Report",
          description: "Use the interactive chat to ask questions about your test results, diagnoses, abnormal values, or medical terms. Get clear answers in plain language. REMEMBER: Always consult healthcare professionals.",
          icon: "",
        },
      ],
      technicalDetails: "We use Groq's LLaMA model for medical document interpretation. The AI recognizes medical terminology, lab values, diagnostic codes, and clinical language. Documents are processed securely and immediately deleted.",
      security: [
        "Your PDFs are securely handled and never permanently stored.",
         "All data transmission is encrypted using HTTPS.",
         "We follow industry best practices for data security.",
      ],
      limitations: [
        "File size limit: Maximum 2MB",
        "Page limit: Up to 3 pages per PDF",
        "Supported files: Text-based PDFs only (no scanned images)",
      ]
    },

    disclaimer: {
      introduction: " Medical Document Analyzer is an educational tool for understanding medical documents. It is  not medical advice, diagnosis, or treatment.",
      noWarranty: "This service is providedwithout any warranty regarding medical accuracy. We do  not guarantee that AI interpretations are medically correct or complete. Healthcare is complex  AI analysis may miss critical details.",
      accuracyLimitation: "While we strive for accuracy, AI analysis of medical documents may contain errors, misinterpretations, or incomplete information. Medical terminology is complex and context-dependent. Always verify with qualified healthcare professionals.",
      professionalAdviceWarning: "This tool does  not replace consultation with licensed healthcare providers. never make medical decisions based solely on this analysis. For diagnoses, treatment, or medical advice, consult doctors, nurses, or other qualified healthcare professionals. In emergencies, call 911 immediately.",
      liabilityLimitation: "We are  not liable for medical decisions, diagnoses, or outcomes based on our analysis. You assume all risks associated with using this educational tool. Our total liability is limited to $0 (the cost of the free service).",
      externalLinks: "We may provide educational links about medical conditions. These are for information only and do  not constitute medical recommendations. Consult healthcare providers before acting on any medical information.",
    },

    contact: {
      introduction: "Questions about medical document analysis? We're here to help (but remember, we're  not doctors!):",
      email: "medical-support@yappdf.ai",
      responseTime: "We respond within 24-48 hours for technical issues. For medical emergencies, do  not contact us.",
      supportedIssues: [
        "Technical issues with document upload or analysis",
        "Questions about how the medical AI works",
        "Privacy concerns regarding health documents",
        "Feature requests for medical document analysis",
        "General inquiries (non-medical)",
        "Partnership or healthcare institution licensing",
      ],
    },

    about: {
      introduction: "AI Tool to Analyze and Explain Medical PDF Documents",
      mission: "To help patients understand medical PDF reports by using AI to analyze data and translate complex medical language into plain English.",
      whatWeDo: "We use  AI to read medical PDFs files, extract key information, and translate complex medical terms into everyday language, so patients can better understand their lab results, imaging reports, and health documents.",
      whyWeExist: "Medical reports are filled with complex terminology that patients struggle to understand. This platform helps you quickly grasp your health information, prepare informed questions for your doctor, and feel more empowered in your healthcare journey.",
      whoItsFor: [
        "Patients trying to understand their lab results and medical reports",
        "Family members helping loved ones navigate health documents",
        "Individuals preparing questions before doctor appointments",
        "Healthcare advocates and patient navigators",
        "Anyone who wants to better understand their health information",
      ],
      features: [
        "AI-analysis medical document analysis",
        "Medical terminology translation to plain language",
        "Highlighting key findings and abnormal values",
        "Reference ranges and explanations for test results",
        "Free daily usage with clear limits",
        "Privacy-first processing with immediate file deletion",
      ],
      commitment: "We are committed to improving patient education and health literacy. However, this tool is  not a substitute for professional medical advice. Always consult qualified healthcare providers for medical decisions. We prioritize your privacy - medical documents are processed in real-time and immediately discarded to protect your health information.",
    },
  },

  finance: {
    privacy: {
      lastUpdated: "October 28, 2025",
      introduction: "At Finance Document Analyzer, protecting your financial information is our top priority. This policy explains how we handle your data when you use our financial document analysis service.",
      dataCollection: [
        "PDF file names and sizes (not the content)",
        "Usage statistics (number of documents analyzed, timestamps)",
         
      ],
      dataUsage: [
        "To provide AI-powered financial document analysis",
        "To prevent abuse and ensure fair usage",
        "To communicate important service updates",
        "To analyze aggregate usage patterns (anonymized)",
      ],
      dataStorage: "<strong>IMPORTANT:</strong> Your financial document content is <strong>never stored</strong>. Documents are processed in real-time and immediately discarded after analysis. We only store metadata (file name, size, upload date) for usage tracking. All processing happens in encrypted memory.",
      dataSharing: "We <strong>never share, sell, or disclose</strong> your financial information to third parties. Your documents are processed by Anthropic's Claude API under strict data protection agreements. Anthropic does  not train AI models on your data. ",
      userRights: [
        "Access your account data and usage history",
        "Delete your account and all associated data",
        "Export your usage metadata",
        "Opt out of non-essential communications",
        "Request details about how your data is processed",
      ],
      cookies: "We use Google AdSense cookies to display ads. You can block ads with an ad blocker, but this will prevent access to the free tier. No financial data is stored in cookies.",
      gdprCompliance: "For EU users: We comply with GDPR. You have the right to access, rectify, erase, restrict processing, and port your data. Financial documents are processed and immediately deleted - we retain no copies. Contact us to exercise your GDPR rights.",
      contactInfo: "support@yappdf.ai",
    },

    terms: {
      lastUpdated: "October 28, 2025",
      introduction: "These Terms of Service govern your use of Finance Document Analyzer (finance.yappdf.ai). By using our service, you agree to these terms.",
      serviceDescription: "Finance Document Analyzer is an AI-powered tool that analyzes financial documents (bank statements, invoices, tax documents, receipts) to provide expense categorization, summaries, and anomaly detection. The service is provided   for informational purposes only.",
      userResponsibilities: [
        "You must be 18+ years old to use this service",
        "You are responsible for the accuracy of documents you upload",
        "You may only upload documents you own or have permission to analyze",
        "You will  not use the service for illegal activities or fraud",
        "You understand this is  not financial advice - consult professionals",
      ],
      prohibitedUses: [
        "Uploading documents containing others' financial information without consent",
        "Using the service to commit fraud, money laundering, or other financial crimes",
        "Attempting to reverse-engineer, hack, or exploit the service",
        "Uploading malware, viruses, or malicious code",
        "Using automated tools to scrape or abuse the service",
        "Relying on output as professional financial, tax, or investment advice",
      ],
      intellectualProperty: "All AI analysis and summaries generated by our service are provided for your personal use. You retain ownership of your uploaded documents. We claim no rights to your financial data. Our service, branding, and technology are protected by intellectual property laws.",
      limitationOfLiability: "<strong>CRITICAL DISCLAIMER:</strong> This service provides document analysis only,  not financial advice. We are  not responsible for financial decisions made based on our analysis. Always consult certified financial advisors, accountants, or tax professionals. We are  not liable for:  errors in AI analysis,   financial losses, tax penalties,  missed transactions or anomalies, data breaches beyond our control.",
      disclaimer: "<strong>NO FINANCIAL ADVICE:</strong> This service is for informational purposes only. It does  not constitute financial, tax, legal, or investment advice. Always consult qualified professionals. We make no guarantees about accuracy, completeness, or suitability of analysis. Use at your own risk.",
      termination: "We may suspend or terminate your access for violating these terms, abusing the service, or for any reason with notice. You may delete your account anytime. Upon termination, your data will be deleted within 30 days.",
      governingLaw: "These terms are governed by the laws of the United States. Disputes will be resolved in US courts. If any provision is invalid, the rest remains in effect.",
      changes: "We may update these terms with notice. Continued use after changes means you accept the new terms. Check this page regularly for updates.",
    },

    howItWorks: {
      introduction: "Finance Document Analyzer uses advanced AI to analyze your financial documents and provide clear insights. Here's how it works:",
      steps: [
        {
          number: 1,
          title: "Upload Your Document",
          description: "Upload a bank statement, invoice, tax document, or receipt (PDF format, max 2MB, 3 pages). Your document is encrypted during upload.",
          icon: "",
        },
        {
          number: 2,
          title: "AI Analysis",
          description: "Our AI analyzes the document to categorize expenses, identify patterns, detect anomalies, and create a summary.",
          icon: "",
        },
        {
          number: 3,
          title: "Ask Questions",
          description: "Chat with your document to ask specific questions about transactions, categories, dates, or patterns. Get instant answers based on your financial data.",
          icon: "",
        },
      ],
      technicalDetails: "We use Groq's LLaMA model for financial document analysis. Documents are processed in encrypted memory and immediately deleted after analysis.",
      security: [
        "Your PDFs are securely handled and never permanently stored.",
         "All data transmission is encrypted using HTTPS.",
         "We follow industry best practices for data security.",
      ],
      limitations: [
        "File size limit: Maximum 2MB",
        "Page limit: Up to 3 pages per PDF",
        "Supported files: Text-based PDFs only (no scanned images)",
      ]
    },

    disclaimer: {
      introduction: "<strong>IMPORTANT:</strong> Finance Document Analyzer is a document analysis tool,  not a financial advisor, accountant, or tax professional. This disclaimer explains limitations of our service.",
      noWarranty: "This service is provided   without warranties of any kind. We do  not guarantee accuracy, completeness, or fitness for any particular purpose. AI analysis may contain errors, omissions, or misinterpretations.",
      accuracyLimitation: "While we strive for accuracy, our AI may:   miscategorize transactions,   miss small transactions,   misinterpret document formats,   fail to detect all anomalies,   provide incomplete summaries. Always verify AI output against original documents.",
      professionalAdviceWarning: "<strong>NOT PROFESSIONAL ADVICE:</strong> This tool does  not provide financial advice, tax advice, investment advice, or accounting services. Do  not make financial decisions based solely on our analysis. Always consult:  Certified Financial Planners for investment decisions,   CPAs or tax professionals for tax matters,   accountants for bookkeeping,   attorneys for legal questions. In case of suspected fraud, contact your bank and authorities immediately.",
      liabilityLimitation: "We are  not responsible for:  financial losses from decisions based on our analysis,   tax penalties or audits,   missed deductions or errors,   investment losses,   fraud detection failures,   data breaches beyond our control. Use this tool to assist with document organization and initial review only -  not as a replacement for professional services.",
      externalLinks: "Our service may link to third-party financial institutions or resources. We are  not responsible for external content, services, or privacy practices. Review their terms before use.",
    },

    contact: {
      introduction: "Have questions about analyzing financial documents? Need help with our service? We're here to assist.",
      email: "support@yappdf.ai",
      responseTime: "We typically respond within 24-48 hours on business days. For urgent security issues, please mark your email as 'URGENT'.",
      supportedIssues: [
        "Technical issues with document upload or analysis",
        "Questions about expense categorization accuracy",
        "Help understanding your analysis results",
        "Account and usage limit questions",
        "Privacy and security concerns",
        "Feature requests and feedback",
        "Bug reports",
      ],
    },

    about: {
      introduction: "AI Tool for analyzing bank statements, invoices, and tax documents.",
      mission: "Our mission is to make financial document analysis accessible to everyone. From tracking personal expenses, managing business finances, or preparing for tax season, we provide free AI tools to help you understand your financial data.",
      whatWeDo: "We analyze financial documents using advanced AI (Claude 3.5 Haiku) to categorize expenses, summarize transactions, detect patterns, and identify anomalies. Our tools help you organize financial information, spot unusual activity, and prepare questions for your accountant or financial advisor.",
      whyWeExist: "Financial literacy starts with understanding your documents. Many people struggle to make sense of bank statements, invoices, and tax forms. We built this tool to bridge that gap - providing instant, clear analysis that empowers you to take control of your finances.",
      whoItsFor: [
        "Individuals tracking personal expenses and budgets",
        "Small business owners managing invoices and expenses",
        "Freelancers organizing receipts for tax season",
        "Anyone preparing to meet with accountants or financial advisors",
        "People who want to understand their spending patterns",
        "Users looking to detect unauthorized transactions or fraud",
      ],
      features: [
        "AI analysis of financial PDF documents",
        "Automatic expense categorization",
        "Transaction summaries and totals",
        "Unusual activity and anomaly detection",
        "Largest transaction highlighting",
        "100% free with daily usage limits",
        "Secure processing with immediate document deletion",
      ],
      commitment: "We are committed to financial privacy and security. However, this tool is  not a substitute for professional financial advice. Always consult certified financial advisors, CPAs, or tax professionals for financial decisions. We prioritize your security - financial documents are processed in real-time in encrypted memory and immediately discarded to protect your sensitive information.",
    },
  },

  // Resume Optimizer (resume.yappdf.ai)
  resume: {
    privacy: {
      lastUpdated: "October 28, 2025",
      introduction: "At Resume Optimizer, we respect your privacy and understand the sensitive nature of resume data. This policy explains how we handle your information when you use our free resume optimization service.",
      dataCollection: [
         
        "Resume file names and sizes (not the content)",
        "Usage statistics (number of resumes analyzed, timestamps)",
         
      ],
      dataUsage: [
        "To provide AI-powered resume optimization and analysis",
        "To enforce daily usage limits (1 resume per day per user)",
        "To prevent abuse and ensure fair usage",
        "To communicate important service updates",
        "To analyze aggregate usage patterns (anonymized)",
      ],
      dataStorage: "Your resume content is never permanently stored. Resumes are processed in real-time, analyzed, and immediately deleted from memory. Only metadata (filename, size, upload timestamp) is stored for usage tracking.",
      dataSharing: "We do  not sell, rent, or share your resume data with third parties. Resume content is sent to Anthropic's Claude API for AI analysis (covered under their privacy policy and data processing agreement). No human at YapPDF.ai ever sees your resume content. Metadata may be shared with:   Anthropic (for AI processing - content only, immediately deleted), and service providers (for infrastructure, no resume content).",
      userRights: [
         
         
        "Request data export (metadata only, no resume content is stored)",
        "Opt out of analytics (contact us)",
        "Be informed of data breaches affecting your account",
      ],
      cookies: "We use essential cookies for session management, and security. No tracking or advertising cookies. You can disable cookies, but the service may  not function properly.",
      gdprCompliance: "For EU users: You have the right to access, rectify, erase, restrict processing, data portability, and object to processing under GDPR. Contact us at support@yappdf.ai for requests. Since we don't store resume content, deletion requests apply to account metadata only.",
      contactInfo: "For privacy questions or data requests, email support@yappdf.ai with subject 'Privacy Request'.",
    },

    terms: {
      lastUpdated: "October 28, 2025",
      introduction: "These Terms of Service govern your use of Resume Optimizer (resume.yappdf.ai), a free AI-powered resume analysis tool. By using this service, you agree to these terms.",
      serviceDescription: "Resume Optimizer analyzes your resume or CV PDF to provide keyword matching, formatting suggestions, job-fit scoring, and ATS (Applicant Tracking System) optimization recommendations.   Analysis is powered by Anthropic's Claude 3.5 Haiku AI model.",
      userResponsibilities: [
        
        
        "Use the service only for legitimate resume optimization purposes",
         
        "Ensure uploaded resumes don't contain illegal, fraudulent, or stolen content",
        "Understand this service provides guidance,  not professional career counseling",
        "Verify all AI suggestions before implementing them",
         
      ],
      prohibitedUses: [
        "Uploading resumes containing false or fabricated information",
        "Using the service for spam, phishing, or identity theft",
        "Attempting to reverse-engineer, hack, or exploit the service",
        "Uploading malware, viruses, or malicious code",
        "Using automated tools to scrape or abuse the service",
         
        "Relying on output as professional career counseling or legal advice",
        "Uploading resumes belonging to others without permission",
      ],
      intellectualProperty: "All AI analysis, suggestions, and feedback generated by our service are provided for your personal use. You retain full ownership of your uploaded resume. We claim no rights to your resume content. Our service, branding, and technology are protected by intellectual property laws.",
      limitationOfLiability: "This service provides resume optimization guidance only,  not professional career counseling. We are  not responsible for job application outcomes, interview failures, or career decisions made based on our suggestions. We are  not liable for:  errors in AI analysis,   rejection by ATS systems,   missed job opportunities,   incorrect keyword suggestions,   formatting issues,   data breaches beyond our control.  ",
      disclaimer: "  This service is for educational purposes only. It does  not constitute professional career counseling, recruiting services, or legal advice. Always research specific job requirements and tailor your resume accordingly. We make no guarantees about job application success, ATS compatibility, or hiring outcomes. Use at your own risk.",
      termination: "We may suspend or terminate your access for violating these terms, abusing the service, or for any reason with notice. You may delete your account anytime. Upon termination, your data will be deleted within 30 days.",
      governingLaw: "These terms are governed by the laws of the United States. Disputes will be resolved in US courts. If any provision is invalid, the rest remains in effect.",
      changes: "We may update these terms with notice. Continued use after changes means you accept the new terms. Check this page regularly for updates.",
    },

    howItWorks: {
      introduction: "Resume Optimizer uses advanced AI to analyze your resume and provide actionable feedback to improve your job applications. Here's how it works:",
      steps: [
        {
          number: 1,
          title: "Upload Your Resume",
          description: "Upload your resume or CV in PDF format (max 2MB, 3 pages). Your document is encrypted during upload and processed securely.",
          icon: "",
        },
        {
          number: 2,
          title: "AI Analysis",
          description: "Our AI analyzes structure, formatting, keywords, ATS compatibility, and content quality.",
          icon: "",
        },
        {
          number: 3,
          title: "Ask Questions",
          description: "Chat with the AI to ask specific questions about improving keywords, formatting sections, quantifying achievements, or tailoring for specific roles.",
          icon: "",
        },
      ],
      technicalDetails: "We use Groq's LLaMA model for resume analysis and ATS optimization. The AI evaluates structure, keywords, formatting consistency, and professional presentation. Documents are immediately deleted after analysis.",
      security: [
        "Your PDFs are securely handled and never permanently stored.",
         "All data transmission is encrypted using HTTPS.",
         "We follow industry best practices for data security.",
      ],
      limitations: [
        "File size limit: Maximum 2MB",
        "Page limit: Up to 3 pages per PDF",
        "Supported files: Text-based PDFs only (no scanned images)",
      ]
    },

    disclaimer: {
      introduction: "Resume Optimizer is a resume analysis tool,  not a career counselor, recruiter, or hiring expert. This disclaimer explains the limitations of our service.",
      noWarranty: "This service is provided   without warranties of any kind. We do  not guarantee job application success, interview invitations, or hiring outcomes. AI analysis may contain errors, omissions, or suggestions that don't fit your specific situation.",
      accuracyLimitation: "While we strive for accuracy, our AI may:  suggest irrelevant keywords for your industry,   miss important qualifications,   provide generic formatting advice,   misinterpret resume context,   fail to account for industry-specific standards. Always use professional judgment when implementing suggestions.",
      professionalAdviceWarning: "This tool does  not provide professional career advice, recruiting services, or job placement assistance. Do  not make career decisions based solely on our analysis. Always:  research specific job descriptions and requirements,   consult career counselors for strategic advice,   tailor your resume to each application,   verify ATS compatibility with target companies. Different industries, roles, and companies have unique resume standards - our general guidance may  not apply to all situations.",
      liabilityLimitation: "We are  not responsible for job application rejections,   missed opportunities due to resume issues,   ATS system failures,   incorrect keyword suggestions,   formatting problems in different systems,   career setbacks from following our advice. Use this tool as one input among many in your job search -  not as the sole guide for resume creation.",
      externalLinks: "Our service may link to third-party career resources, job boards, or resume services. We are  not responsible for external content, services, or privacy practices. Review their terms before use.",
    },

    contact: {
      introduction: "Have questions about optimizing your resume? Need help with our service? We're here to assist.",
      email: "support@yappdf.ai",
      responseTime: "We typically respond within 24-48 hours on business days. For urgent technical issues, please mark your email as 'URGENT'.",
      supportedIssues: [
        "Technical issues with resume upload or analysis",
        "Questions about keyword suggestions or ATS optimization",
        "Help understanding your feedback and recommendations",
        "Account and usage limit questions",
        "Privacy and security concerns",
        "Feature requests and feedback",
        "Bug reports",
      ],
    },

    about: {
      introduction: "AI-powered resume analysis with keyword matching, formatting suggestions, and ATS compatibility checks.",
      mission: "Our mission is to help job seekers create better resumes that get past ATS systems and catch recruiters' attention. We believe everyone deserves access to professional resume feedback, regardless of budget.",
      whatWeDo: "We analyze resumes using advanced AI (Claude 3.5 Haiku) to identify keyword gaps, suggest formatting improvements, assess ATS compatibility, and provide actionable feedback. Our tools help you optimize your resume structure, quantify achievements, and tailor content for specific roles.",
      whyWeExist: "Many qualified candidates are filtered out by ATS systems before human recruiters ever see their resumes. Professional resume reviews are expensive and  not accessible to everyone. We built this tool to democratize access to resume optimization - helping job seekers improve their applications and increase their chances of landing interviews.",
      whoItsFor: [
        "Job seekers preparing applications for ATS-based hiring systems",
        "Recent graduates creating their first professional resumes",
        "Career changers tailoring resumes for new industries",
        "Professionals updating resumes after years in the same role",
        "Anyone who wants to improve their resume's keyword optimization",
        "People preparing for job fairs or networking events",
      ],
      features: [
        "AI-powered resume structure and content analysis",
        "ATS keyword matching and optimization",
        "Professional formatting suggestions",
        "Achievement quantification recommendations",
        "Job-fit scoring and relevance assessment",
        "100% free with daily usage limits",
        "Full privacy - resumes immediately deleted after processing",
      ],
      commitment: "We are committed to your privacy and career success. However, this tool is  not a substitute for professional career counseling or recruiting services. Always research specific job requirements and tailor your resume accordingly. We prioritize your privacy - resumes are processed in real-time in encrypted memory and immediately discarded to protect your personal information.",
    },
  },

  // Property Document Analyzer (property.yappdf.ai)
  property: {
    privacy: {
      lastUpdated: "October 28, 2025",
      introduction: "At Property Document Analyzer, we respect your privacy and understand the sensitive nature of real estate documents. This policy explains how we handle your information when you use our free property document analysis service.",
      dataCollection: [
        
         
        "Document file names and sizes (not the content)",
        "Usage statistics (number of documents analyzed, timestamps)",
         
      ],
      dataUsage: [
        "To provide AI-powered property document analysis",
        
        "To prevent abuse and ensure fair usage",
        "To communicate important service updates",
        "To analyze aggregate usage patterns (anonymized)",
      ],
      dataStorage: "Your property document content is never permanently stored. Documents are processed in real-time, analyzed, and immediately deleted from memory. Only metadata (filename, size, upload timestamp) is stored for usage tracking.",
      dataSharing: "We do  not sell, rent, or share your property documents with third parties. Document content is sent to Anthropic's Claude API for AI analysis (covered under their privacy policy and data processing agreement). No human at YapPDF.ai ever sees your property document content. Metadata may be shared with:   Anthropic (for AI processing - content only, immediately deleted), and service providers (for infrastructure, no document content).",
      userRights: [
         
         
        "Request data export (metadata only, no document content is stored)",
        "Opt out of analytics (contact us)",
        "Be informed of data breaches affecting your account",
      ],
      cookies: "We use essential cookies for  session management, and security. No tracking or advertising cookies. You can disable cookies, but the service may  not function properly.",
      gdprCompliance: "For EU users: You have the right to access, rectify, erase, restrict processing, data portability, and object to processing under GDPR. Contact us at support@yappdf.ai for requests. Since we don't store document content, deletion requests apply to account metadata only.",
      contactInfo: "For privacy questions or data requests, email support@yappdf.ai with subject 'Privacy Request'.",
    },

    terms: {
      lastUpdated: "October 28, 2025",
      introduction: "These Terms of Service govern your use of Property Document Analyzer (property.yappdf.ai), a free AI-powered real estate document analysis tool. By using this service, you agree to these terms.",
      serviceDescription: "Property Document Analyzer analyzes property deeds, lease agreements, and real estate contracts to extract owner details, summarize terms, and identify risk clauses.     Analysis is powered by Anthropic's Claude 3.5 Haiku AI model.",
      userResponsibilities: [
        
        
        "Use the service only for legitimate property document analysis purposes",
        
        "Ensure you have legal right to upload and analyze the documents",
        "Understand this service provides analysis,  not legal advice or real estate counseling",
        "Verify all AI analysis with licensed real estate professionals",
         
      ],
      prohibitedUses: [
        "Uploading fraudulent or forged property documents",
        "Using the service for illegal real estate schemes or fraud",
        "Attempting to reverse-engineer, hack, or exploit the service",
        "Uploading malware, viruses, or malicious code",
        "Using automated tools to scrape or abuse the service",
         
        "Relying on output as legal advice or professional real estate counseling",
        "Uploading documents you don't have permission to analyze",
      ],
      intellectualProperty: "All AI analysis and summaries generated by our service are provided for your personal use. You retain ownership of your uploaded documents. We claim no rights to your property documents. Our service, branding, and technology are protected by intellectual property laws.",
      limitationOfLiability: "This service provides document analysis only,  not legal advice or real estate counseling. We are  not responsible for property transactions, legal disputes, or financial losses based on our analysis. We are  not liable for:  errors in AI analysis,   missed clauses or risk factors,   property transaction failures,   legal disputes,   financial losses,   data breaches beyond our control.  ",
      disclaimer: "This service is for informational purposes only. It does  not constitute legal advice, real estate counseling, or professional services. Always consult licensed real estate attorneys, agents, and professionals. We make no guarantees about analysis accuracy, completeness, or suitability for property decisions. Use at your own risk.",
      termination: "We may suspend or terminate your access for violating these terms, abusing the service, or for any reason with notice. You may delete your account anytime. Upon termination, your data will be deleted within 30 days.",
      governingLaw: "These terms are governed by the laws of the United States. Disputes will be resolved in US courts. If any provision is invalid, the rest remains in effect.",
      changes: "We may update these terms with notice. Continued use after changes means you accept the new terms. Check this page regularly for updates.",
    },

    howItWorks: {
      introduction: "Property Document Analyzer uses advanced AI to analyze real estate documents and extract key information. Here's how it works:",
      steps: [
        {
          number: 1,
          title: "Upload Your Document",
          description: "Upload a property deed, lease agreement, or real estate contract in PDF format (max 2MB, 3 pages). Your document is encrypted during upload.",
          icon: "",
        },
        {
          number: 2,
          title: "AI Analysis",
          description: "Our AI extracts owner details, property descriptions, lease terms, financial obligations, and identifies risk clauses.",
          icon: "",
        },
        {
          number: 3,
          title: "Ask Questions",
          description: "Chat with the AI to ask specific questions about clauses, terms, obligations, dates, or any aspect of your property document.",
          icon: "",
        },
      ],
      technicalDetails: "We use Groq's LLaMA model for real estate document analysis. The AI identifies parties, extracts property details, summarizes lease terms, and flags risk clauses. Documents are immediately deleted after analysis.",
      security: [
        "Your PDFs are securely handled and never permanently stored.",
         "All data transmission is encrypted using HTTPS.",
         "We follow industry best practices for data security.",
      ],
      limitations: [
        "File size limit: Maximum 2MB",
        "Page limit: Up to 3 pages per PDF",
        "Supported files: Text-based PDFs only (no scanned images)",
      ]
    },

    disclaimer: {
      introduction: "Property Document Analyzer is a document analysis tool,  not a real estate attorney, agent, or legal advisor. This disclaimer explains the limitations of our service.",
      noWarranty: "This service is provided   without warranties of any kind. We do  not guarantee accuracy of owner details, term summaries, or risk identification. AI analysis may contain errors, omissions, or misinterpretations of complex real estate language.",
      accuracyLimitation: "While we strive for accuracy, our AI may miss important clauses or terms,   misinterpret complex legal language,   fail to identify all risk factors,   extract incomplete party information,   misunderstand property descriptions. Always verify AI output against original documents and consult professionals.",
      professionalAdviceWarning: " This tool does  not provide legal advice, real estate counseling, or professional services. Do  not make property decisions based solely on our analysis. Always consult:  licensed real estate attorneys for legal matters,   real estate agents for property transactions,   title companies for ownership verification,   inspectors for property condition. Property transactions involve significant financial and legal risks - professional guidance is essential.",
      liabilityLimitation: "We are  not responsible for:  property transaction failures,   legal disputes arising from documents,   financial losses from missed clauses,   title issues or ownership disputes,   lease violations or breaches,   undiscovered risk factors. Use this tool for preliminary review only -  not as a replacement for professional legal and real estate services.",
      externalLinks: "Our service may link to third-party real estate resources, legal services, or property databases. We are  not responsible for external content, services, or privacy practices. Review their terms before use.",
    },

    contact: {
      introduction: "Have questions about analyzing property documents? Need help with our service? We're here to assist.",
      email: "support@yappdf.ai",
      responseTime: "We typically respond within 24-48 hours on business days. For urgent technical issues, please mark your email as 'URGENT'.",
      supportedIssues: [
        "Technical issues with document upload or analysis",
        "Questions about owner extraction or term summaries",
        "Help understanding your analysis results",
        "Account and usage limit questions",
        "Privacy and security concerns",
        "Feature requests and feedback",
        "Bug reports",
      ],
    },

    about: {
      introduction: "AI Tool for analyzing property deeds, lease agreements, and real estate documents.",
      mission: "Our mission is to make real estate document analysis simple, accurate, and accessible. Whether you're a tenant reviewing a lease, a buyer examining a deed, or a property owner analyzing contracts, we provide free AI tools to help you understand critical property documents.",
      whatWeDo: "We analyze property documents using advanced AI (Claude 3.5 Haiku) to extract owner details, summarize lease terms, identify financial obligations, and flag potential risk clauses. Our tools help you understand complex real estate language and prepare informed questions for your attorney or agent.",
      whyWeExist: "Real estate documents are often dense, confusing, and filled with legal jargon. Many people sign leases or purchase agreements without fully understanding the terms. We built this tool to empower property buyers, renters, and owners to understand their documents before making critical decisions.",
      whoItsFor: [
        "Home buyers examining property deeds and purchase contracts",
        "Landlords analyzing rental agreements and terms",
        "Property investors reviewing real estate contracts",
        "Anyone preparing to meet with real estate attorneys or agents",
        "People who want to understand property obligations and rights",
      ],
      features: [
        "AI analysis of property PDF documents",
        "Automatic owner and party extraction",
        "Lease term and duration summaries",
        "Financial obligation identification",
        "Risk clause detection",
        "Important date and deadline extraction",
        "100% free with daily usage limits",
        "Complete confidentiality - documents immediately deleted after processing",
      ],
      commitment: "We are committed to your privacy and informed property decisions. However, this tool is  not a substitute for professional legal advice or real estate services.  always consult licensed real estate attorneys, agents, and professionals for property transactions and legal matters. We prioritize your security - property documents are processed in real-time in encrypted memory and immediately discarded to protect your sensitive information.",
    },
  },

  // Insurance Document Analyzer (insurance.yappdf.ai)
  insurance: {
    privacy: {
      lastUpdated: "October 28, 2025",
      introduction: "At Insurance Document Analyzer, we respect your privacy and understand the sensitive nature of insurance documents. This policy explains how we handle your information when you use our free insurance document analysis service.",
      dataCollection: [
        
         
        "Document file names and sizes (not the content)",
        "Usage statistics (number of documents analyzed, timestamps)",
         
      ],
      dataUsage: [
        "To provide AI-powered insurance document analysis",
        
        "To prevent abuse and ensure fair usage",
        "To communicate important service updates",
        "To analyze aggregate usage patterns (anonymized)",
      ],
      dataStorage: "Your insurance document content is never permanently stored. Documents are processed in real-time, analyzed, and immediately deleted from memory. Only metadata (filename, size, upload timestamp) is stored for usage tracking. ",
      dataSharing: "We do  not sell, rent, or share your insurance documents with third parties. Document content is sent to Anthropic's Claude API for AI analysis (covered under their privacy policy and data processing agreement). No human at YapPDF.ai ever sees your insurance document content. Metadata may be shared with:   Anthropic (for AI processing - content only, immediately deleted), and service providers (for infrastructure, no document content).",
      userRights: [
         
         
        "Request data export (metadata only, no document content is stored)",
        "Opt out of analytics (contact us)",
        "Be informed of data breaches affecting your account",
      ],
      cookies: "We use essential cookies for session management, and security. No tracking or advertising cookies. You can disable cookies, but the service may  not function properly.",
      gdprCompliance: "For EU users: You have the right to access, rectify, erase, restrict processing, data portability, and object to processing under GDPR. Contact us at support@yappdf.ai for requests. Since we don't store document content, deletion requests apply to account metadata only.",
      contactInfo: "For privacy questions or data requests, email support@yappdf.ai with subject 'Privacy Request'.",
    },

    terms: {
      lastUpdated: "October 28, 2025",
      introduction: "These Terms of Service govern your use of Insurance Document Analyzer (insurance.yappdf.ai), a free AI-powered insurance document analysis tool. By using this service, you agree to these terms.",
      serviceDescription: "Insurance Document Analyzer analyzes insurance policies and claim forms to highlight coverage, identify exclusions, and explain claim eligibility.     Analysis is powered by Anthropic's Claude 3.5 Haiku AI model.",
      userResponsibilities: [
        
        
        "Use the service only for legitimate insurance document analysis purposes",
        
        "Ensure you have legal right to upload and analyze the documents",
        "Understand this service provides analysis,  not insurance advice or claim counseling",
        "Verify all AI analysis with licensed insurance professionals",
         
      ],
      prohibitedUses: [
        "Uploading fraudulent or forged insurance documents",
        "Using the service to commit insurance fraud",
        "Attempting to reverse-engineer, hack, or exploit the service",
        "Uploading malware, viruses, or malicious code",
        "Using automated tools to scrape or abuse the service",
         
        "Relying on output as insurance advice or claim approval predictions",
        "Uploading documents you don't have permission to analyze",
      ],
      intellectualProperty: "All AI analysis and summaries generated by our service are provided for your personal use. You retain ownership of your uploaded documents. We claim no rights to your insurance documents. Our service, branding, and technology are protected by intellectual property laws.",
      limitationOfLiability: "This service provides document analysis only,  not insurance advice or claim counseling. We are  not responsible for claim denials, coverage disputes, or insurance decisions based on our analysis. We are  not liable for:  errors in AI analysis,   missed exclusions or coverage gaps,   claim denials or disputes,   insurance coverage failures,   financial losses,   data breaches beyond our control.  ",
      disclaimer: " This service is for informational purposes only. It does  not constitute insurance advice, claim counseling, or professional services. Always consult licensed insurance agents, brokers, and professionals. We make no guarantees about coverage, claim eligibility, or analysis accuracy. Use at your own risk.",
      termination: "We may suspend or terminate your access for violating these terms, abusing the service, or for any reason with notice. You may delete your account anytime. Upon termination, your data will be deleted within 30 days.",
      governingLaw: "These terms are governed by the laws of the United States. Disputes will be resolved in US courts. If any provision is invalid, the rest remains in effect.",
      changes: "We may update these terms with notice. Continued use after changes means you accept the new terms. Check this page regularly for updates.",
    },

    howItWorks: {
      introduction: "Insurance Document Analyzer is an AI-powered tool that helps you understand insurance policies and claim forms by extracting coverage details, exclusions, deductibles, and claim requirements in seconds.",
      steps: [
        {
          number: 1,
          title: "Upload Your Insurance Document",
          description: "Upload insurance policy PDF or claim form in PDF format (max 2MB, 3 pages). Your insurance document is encrypted during upload and processed securely.",
          icon: "",
        },
        {
          number: 2,
          title: "AI Insurance Policy Analysis",
          description: "Our AI insurance document analyzer extracts details, exclusions, claim requirements, deductibles, and important policy terms.",
          icon: "",
        },
        {
          number: 3,
          title: "Ask Questions",
          description: "Chat with the AI to ask specific questions about your insurance coverage, exclusions, claim processes, or policy terms and get instant answers.",
          icon: "",
        },
      ],
      technicalDetails: "We use Groq's LLaMA model for insurance document analysis. The AI identifies coverage, detects exclusions, summarizes claim requirements, and explains policy terms. Documents are immediately deleted after analysis.",
      security: [
        "Your PDFs are securely handled and never permanently stored.",
         "All data transmission is encrypted using HTTPS.",
         "We follow industry best practices for data security.",
      ],
      limitations: [
        "File size limit: Maximum 2MB",
        "Page limit: Up to 3 pages per PDF",
        "Supported files: Text-based PDFs only (no scanned images)",
      ]
    },

    disclaimer: {
      introduction: "Insurance Document Analyzer is a document analysis tool,  not an insurance agent, broker, or claims adjuster. This disclaimer explains the limitations of our service.",
      noWarranty: "This service is provided   without warranties of any kind. We do  not guarantee accuracy of coverage identification, exclusion detection, or claim eligibility analysis. AI may contain errors, omissions, or misinterpretations of complex insurance language.",
      accuracyLimitation: "While we strive for accuracy, our AI may:  miss important exclusions or limitations,   misinterpret policy language,   fail to identify all coverage gaps,   extract incomplete claim requirements,   misunderstand deductible or limit structures. Always verify AI output against original policy documents and consult professionals.",
      professionalAdviceWarning: "   This tool does  not provide insurance advice, claim counseling, or professional services. Do  not make insurance decisions based solely on our analysis. Always consult:  licensed insurance agents for coverage questions,   insurance brokers for policy comparisons,   claims adjusters for claim guidance,   attorneys for coverage disputes. Insurance policies are legal contracts - professional guidance is essential for understanding your rights and obligations.",
      liabilityLimitation: "We are  not responsible for:  claim denials due to missed exclusions,   coverage disputes or gaps,   financial losses from misunderstood policy terms,   denied claims based on eligibility misinterpretation,   premium or deductible miscalculations,   uncovered losses. Use this tool for preliminary review only -  not as a replacement for professional insurance services.",
      externalLinks: "Our service may link to third-party insurance resources, agent directories, or claims services. We are  not responsible for external content, services, or privacy practices. Review their terms before use.",
    },

    contact: {
      introduction: "Have questions about analyzing insurance documents? Need help with our service? We're here to assist.",
      email: "support@yappdf.ai",
      responseTime: "We typically respond within 24-48 hours on business days. For urgent technical issues, please mark your email as 'URGENT'.",
      supportedIssues: [
        "Technical issues with document upload or analysis",
        "Questions about coverage or exclusion identification",
        "Help understanding your analysis results",
        "Account and usage limit questions",
        "Privacy and security concerns",
        "Feature requests and feedback",
        "Bug reports",
      ],
    },

    about: {
      introduction: "AI insurance document analyzer for insurance policies and claim forms.",
      mission: "Our mission is to make complex insurance documents easy to understand. Whether you're reviewing a health insurance policy, auto coverage, homeowners insurance, or filing a claim, we provide free AI tools to analyze your insurance PDFs and explain your coverage, exclusions, and rights.",
      whatWeDo: "We analyze insurance documents using advanced AI (Claude 3.5 Haiku) to highlight coverage details, identify exclusions, explain claim eligibility requirements, and summarize important policy terms. Our tools help you understand complex insurance language and prepare informed questions for your agent or broker.",
      whyWeExist: "Insurance policies are notoriously difficult to understand, filled with complex terms and fine print. Many people don't fully understand their coverage until they need to file a claim. We built this tool to empower policyholders to understand what they're covered for, what's excluded, and how to navigate the claims process.",
      whoItsFor: [
        "Policyholders reviewing health, auto, home, or life insurance policies",
        "Individuals filing insurance claims who need to understand eligibility",
        "Consumers comparing insurance policies before purchasing",
        "People preparing to meet with insurance agents or brokers",
        "Anyone who wants to understand their coverage and exclusions",
        "Individuals dealing with claim denials who need clarity",
      ],
      features: [
        "AI insurance policy PDF analysis",
        "Coverage highlights and identification",
        "Exclusion and limitation detection",
        "Claim eligibility requirement extraction",
        "Deductible and premium summaries",
        "Important insurance deadline identification",
        "100% free with daily usage limits",
        "Complete confidentiality - documents immediately deleted after processing",
      ],
      commitment: "We are committed to your privacy and informed insurance decisions. However, this tool is  not a substitute for professional insurance advice.  always consult licensed insurance agents, brokers, and professionals for coverage questions and claim guidance. We prioritize your security - insurance documents are processed in real-time in encrypted memory and immediately discarded to protect your sensitive information.",
    },
  },

  // Education Document Analyzer (education.yappdf.ai)
  education: {
    privacy: {
      lastUpdated: "October 28, 2025",
      introduction: "At Education Document Analyzer, we respect your privacy and understand the sensitive nature of academic documents. This policy explains how we handle your information when you use our free academic document analysis service.",
      dataCollection: [
        
         
        "Document file names and sizes (not the content)",
        "Usage statistics (number of documents analyzed, timestamps)",
         
      ],
      dataUsage: [
        "To provide AI-powered academic document analysis",
        
        "To prevent abuse and ensure fair usage",
        "To communicate important service updates",
        "To analyze aggregate usage patterns (anonymized)",
      ],
      dataStorage: "Your academic document content is never permanently stored. Documents are processed in real-time, analyzed, and immediately deleted from memory. Only metadata (filename, size, upload timestamp) is stored for usage tracking. We comply with FERPA (Family Educational Rights and Privacy Act) principles for student privacy.",
      dataSharing: "We do  not sell, rent, or share your academic documents with third parties. Document content is sent to Anthropic's Claude API for AI analysis (covered under their privacy policy and data processing agreement). No human at YapPDF.ai ever sees your academic document content. Metadata may be shared with:   Anthropic (for AI processing - content only, immediately deleted), and service providers (for infrastructure, no document content).",
      userRights: [
         
         
        "Request data export (metadata only, no document content is stored)",
        "Opt out of analytics (contact us)",
        "Be informed of data breaches affecting your account",
      ],
      cookies: "We use essential cookies for session management, and security. No tracking or advertising cookies. You can disable cookies, but the service may  not function properly.",
      gdprCompliance: "For EU users: You have the right to access, rectify, erase, restrict processing, data portability, and object to processing under GDPR. Contact us at support@yappdf.ai for requests. Since we don't store document content, deletion requests apply to account metadata only.",
      contactInfo: "For privacy questions or data requests, email support@yappdf.ai with subject 'Privacy Request'.",
    },

    terms: {
      lastUpdated: "October 28, 2025",
      introduction: "These Terms of Service govern your use of Education Document Analyzer (education.yappdf.ai), a free AI-powered academic document analysis tool. By using this service, you agree to these terms.",
      serviceDescription: "Education Document Analyzer analyzes academic transcripts, certificates, and research papers to provide summaries, plagiarism detection, and grade mapping.     Analysis is powered by Anthropic's Claude 3.5 Haiku AI model.",
      userResponsibilities: [
        
        
        "Use the service only for legitimate academic document analysis purposes",
        
        "Ensure you have legal right to upload and analyze the documents",
        "Understand this service provides analysis,  not academic counseling or plagiarism adjudication",
        "Verify all AI analysis with professors and academic advisors",
         
        "Do  not upload documents for cheating or academic dishonesty",
      ],
      prohibitedUses: [
        "Uploading forged or fraudulent academic documents",
        "Using the service to facilitate academic dishonesty or cheating",
        "Attempting to reverse-engineer, hack, or exploit the service",
        "Uploading malware, viruses, or malicious code",
        "Using automated tools to scrape or abuse the service",
         
        "Relying on plagiarism detection as authoritative adjudication",
        "Uploading documents you don't have permission to analyze",
      ],
      intellectualProperty: "All AI analysis and summaries generated by our service are provided for your personal educational use. You retain ownership of your uploaded documents. We claim no rights to your academic documents or research. Our service, branding, and technology are protected by intellectual property laws.",
      limitationOfLiability: "This service provides document analysis only,  not academic counseling or plagiarism adjudication. We are  not responsible for academic decisions, grade disputes, or plagiarism accusations based on our analysis. We are  not liable for:  errors in AI analysis,   incorrect grade calculations or conversions,   plagiarism false positives or false negatives,   academic consequences,   grade disputes,   data breaches beyond our control.  ",
      disclaimer: "NO ACADEMIC COUNSELING: This service is for informational purposes only. It does  not constitute academic counseling, plagiarism adjudication, or professional educational services. Always consult professors, academic advisors, and institution policies. We make no guarantees about analysis accuracy, plagiarism detection completeness, or grade calculations. Use at your own risk.",
      termination: "We may suspend or terminate your access for violating these terms, abusing the service, or for any reason with notice. You may delete your account anytime. Upon termination, your data will be deleted within 30 days.",
      governingLaw: "These terms are governed by the laws of the United States. Disputes will be resolved in US courts. If any provision is invalid, the rest remains in effect.",
      changes: "We may update these terms with notice. Continued use after changes means you accept the new terms. Check this page regularly for updates.",
    },

    howItWorks: {
      introduction: "Education Document Analyzer uses advanced AI to analyze academic documents and extract key information. Here's how it works:",
      steps: [
        {
          number: 1,
          title: "Upload Your Document",
          description: "Upload your academic transcript, certificate, or research paper in PDF format (max 2MB, 3 pages). Your document is encrypted during upload and processed securely.",
          icon: "",
        },
        {
          number: 2,
          title: "AI Analysis",
          description: "Our AI academic document analyzer extracts grades, credits, GPA, summarizes research findings, and identifies potential plagiarism indicators.",
          icon: "",
        },
        {
          number: 3,
          title: "Ask Questions",
          description: "Chat with the AI to ask specific questions about grades, credits, research findings, or any part of your academic PDF document.",
          icon: "",
        },
      ],
      technicalDetails: "We use Groq's LLaMA model for academic document analysis. The AI extracts grades, summarizes research, identifies plagiarism patterns, and converts grade systems. Documents are immediately deleted after analysis.",
      security: [
        "Your PDFs are securely handled and never permanently stored.",
         "All data transmission is encrypted using HTTPS.",
         "We follow industry best practices for data security.",
      ],
      limitations: [
        "File size limit: Maximum 2MB",
        "Page limit: Up to 3 pages per PDF",
        "Supported files: Text-based PDFs only (no scanned images)",
      ]
    },

    disclaimer: {
      introduction: "Education Document Analyzer is a document analysis tool,  not an academic advisor, professor, or plagiarism detection authority. This disclaimer explains the limitations of our service.",
      noWarranty: "This service is provided   without warranties of any kind. We do  not guarantee accuracy of grade calculations, GPA conversions, or plagiarism detection. AI may contain errors, omissions, or misinterpretations of academic documents.",
      accuracyLimitation: "While we strive for accuracy, our AI may:  miscalculate GPAs or credit hours,   miss plagiarism instances (false negatives),   flag innocent similarities as plagiarism (false positives),   misinterpret grading scales,   incorrectly summarize research findings. Always verify AI output against original documents and consult academic professionals.",
      professionalAdviceWarning: "This tool does  not provide academic counseling, career advice, or authoritative plagiarism adjudication. Do  not make academic decisions based solely on our analysis. Always consult:  professors for research and academic guidance,   academic advisors for degree planning,   institution plagiarism detection services for authoritative checks,   registrars for official transcript interpretations. Academic integrity and success require professional guidance from your institution.",
      liabilityLimitation: "We are  not responsible for:  academic consequences from plagiarism detection errors,   grade disputes or miscalculations,   degree planning mistakes,   academic dishonesty accusations,   research misinterpretations,   credit transfer failures. Use this tool for preliminary review only -  not as a replacement for institutional academic services.",
      externalLinks: "Our service may link to third-party academic resources, plagiarism detection services, or educational platforms. We are  not responsible for external content, services, or privacy practices. Review their terms before use.",
    },

    contact: {
      introduction: "Have questions about analyzing academic documents? Need help with our service? We're here to assist.",
      email: "support@yappdf.ai",
      responseTime: "We typically respond within 24-48 hours on business days. For urgent technical issues, please mark your email as 'URGENT'.",
      supportedIssues: [
        "Technical issues with document upload or analysis",
        "Questions about grade calculations or conversions",
        "Help understanding your analysis results",
        "Account and usage limit questions",
        "Privacy and security concerns",
        "Feature requests and feedback",
        "Bug reports",
      ],
    },

    about: {
      introduction: "AI Tool for analyzing academic transcripts, certificates, and research papers.",
      mission: "Our mission is to help students and researchers understand their academic documents better. From analyzing transcripts for transfer credits to reviewing a research paper and verifying certificates for accuracy, we provide free AI tools to assist with academic document analysis.",
      whatWeDo: "We analyze academic documents using advanced AI (Claude 3.5 Haiku) to extract grades, calculate GPAs, summarize research findings, identify potential plagiarism, and convert grade systems. Our tools help students understand their academic performance and researchers review document quality.",
      whyWeExist: "Academic documents can be complex and confusing. Students often need help understanding transcripts, calculating GPAs across different systems, or getting quick summaries of research papers. We built this tool to democratize access to academic document analysis and help students make informed educational decisions.",
      whoItsFor: [
        "Students reviewing transcripts for transfer credits or applications",
        "Researchers summarizing academic papers and checking for plagiarism",
        "International students converting grades to different systems",
        "Graduate school applicants preparing academic materials",
        "Anyone who wants to understand their academic performance",
        "Educators reviewing student work for quality and originality",
      ],
      features: [
        "AI analysis of academic PDF documents",
        "GPA and credit hour extraction",
        "Grade conversion across systems",
        "Research paper summarization",
        "Plagiarism pattern identification",
        "Course breakdown and performance analysis",
        "Free daily usage with clear limits",
        "FERPA-compliant privacy with immediate document deletion",
      ],
      commitment: "We are committed to student privacy and academic integrity. However, this tool is  not a substitute for professional academic counseling or authoritative plagiarism detection. Always consult professors, academic advisors, and your institution's official services for academic decisions. We prioritize your privacy - academic documents are processed in real-time in encrypted memory and immediately discarded to protect your sensitive educational records.",
    },
  },

  // Business Document Analyzer (business.yappdf.ai)
  business: {
    privacy: {
      lastUpdated: "October 28, 2025",
      introduction: "At Business Document Analyzer, we respect your privacy and understand the sensitive nature of business documents. This policy explains how we handle your information when you use our free business document analysis service.",
      dataCollection: [
        
         
        "Document file names and sizes (not the content)",
        "Usage statistics (number of documents analyzed, timestamps)",
         
      ],
      dataUsage: [
        "To provide AI-powered business document analysis",
        "",
        "To prevent abuse and ensure fair usage",
        "To communicate important service updates",
        "To analyze aggregate usage patterns (anonymized)",
      ],
      dataStorage: "Your business document content is never permanently stored. Documents are processed in real-time, analyzed, and immediately deleted from memory. Only metadata (filename, size, upload timestamp) is stored for usage tracking.",
      dataSharing: "We do  not sell, rent, or share your business documents with third parties. Document content is sent to Anthropic's Claude API for AI analysis (covered under their privacy policy and data processing agreement). No human at YapPDF.ai ever sees your business document content. Metadata may be shared with:   Anthropic (for AI processing - content only, immediately deleted), and service providers (for infrastructure, no document content).",
      userRights: [
         
         
        "Request data export (metadata only, no document content is stored)",
        "Opt out of analytics (contact us)",
        "Be informed of data breaches affecting your account",
      ],
      cookies: "We use essential cookies for session management, and security. No tracking or advertising cookies. You can disable cookies, but the service may  not function properly.",
      gdprCompliance: "For EU users: You have the right to access, rectify, erase, restrict processing, data portability, and object to processing under GDPR. Contact us at support@yappdf.ai for requests. Since we don't store document content, deletion requests apply to account metadata only.",
      contactInfo: "For privacy questions or data requests, email support@yappdf.ai with subject 'Privacy Request'.",
    },

    terms: {
      lastUpdated: "October 28, 2025",
      introduction: "These Terms of Service govern your use of Business Document Analyzer (business.yappdf.ai), a free AI-powered business document analysis tool. By using this service, you agree to these terms.",
      serviceDescription: "Business Document Analyzer analyzes business reports, proposals, and audit PDFs to extract KPIs, analyze tone, and identify action points.     Analysis is powered by Anthropic's Claude 3.5 Haiku AI model.",
      userResponsibilities: [
        
        
        "Use the service only for legitimate business document analysis purposes",
        
        "Ensure you have legal right to upload and analyze the documents",
        "Understand this service provides analysis,  not business consulting or strategic advice",
        "Verify all AI analysis with business professionals and advisors",
         
      ],
      prohibitedUses: [
        "Uploading confidential documents without proper authorization",
        "Using the service for competitive intelligence or espionage",
        "Attempting to reverse-engineer, hack, or exploit the service",
        "Uploading malware, viruses, or malicious code",
        "Using automated tools to scrape or abuse the service",
         
        "Relying on output as professional business consulting or strategic advice",
        "Uploading documents you don't have permission to analyze",
      ],
      intellectualProperty: "All AI analysis and summaries generated by our service are provided for your business use. You retain ownership of your uploaded documents. We claim no rights to your business documents. Our service, branding, and technology are protected by intellectual property laws.",
      limitationOfLiability: "This service provides document analysis only,  not business consulting or strategic advice. We are  not responsible for business decisions, strategic failures, or financial losses based on our analysis. We are  not liable for:  errors in AI analysis,   incorrect KPI extraction,   misinterpreted tone or sentiment,   missed action items,   business failures,   data breaches beyond our control.  ",
      disclaimer: "NO BUSINESS CONSULTING: This service is for informational purposes only. It does  not constitute business consulting, strategic advice, or professional services. Always consult business advisors, consultants, and professionals. We make no guarantees about analysis accuracy, KPI completeness, or business outcomes. Use at your own risk.",
      termination: "We may suspend or terminate your access for violating these terms, abusing the service, or for any reason with notice. You may delete your account anytime. Upon termination, your data will be deleted within 30 days.",
      governingLaw: "These terms are governed by the laws of the United States. Disputes will be resolved in US courts. If any provision is invalid, the rest remains in effect.",
      changes: "We may update these terms with notice. Continued use after changes means you accept the new terms. Check this page regularly for updates.",
    },

    howItWorks: {
      introduction: "Business Document Analyzer uses advanced AI to analyze business documents and extract key insights. Here's how it works:",
      steps: [
        {
          number: 1,
          title: "Upload Your Document",
          description: "Upload a business report, proposal, or audit in PDF format (max 2MB, 3 pages). Your document is encrypted during upload and processed securely.",
          icon: "",
        },
        {
          number: 2,
          title: "AI Analysis",
          description: "Our AI extracts KPIs, identifies action items, analyzes tone and sentiment, and summarizes key findings.",
          icon: "",
        },
        {
          number: 3,
          title: "Ask Questions",
          description: "Chat with the AI to ask specific questions about metrics, action items, findings, or any aspect of your business document.",
          icon: "",
        },
      ],
      technicalDetails: "We use Groq's LLaMA model for business document analysis. The AI extracts KPIs, identifies action items, analyzes tone, and summarizes findings. Documents are immediately deleted after analysis.",
      security: [
        "Your PDFs are securely handled and never permanently stored.",
         "All data transmission is encrypted using HTTPS.",
         "We follow industry best practices for data security.",
      ],
      limitations: [
        "File size limit: Maximum 2MB",
        "Page limit: Up to 3 pages per PDF",
        "Supported files: Text-based PDFs only (no scanned images)",
      ]
    },

    disclaimer: {
      introduction: "Business Document Analyzer is a document analysis tool,  not a business consultant, strategist, or advisor. This disclaimer explains the limitations of our service.",
      noWarranty: "This service is provided   without warranties of any kind. We do  not guarantee accuracy of KPI extraction, tone analysis, or action item identification. AI may contain errors, omissions, or misinterpretations of business documents.",
      accuracyLimitation: "While we strive for accuracy, our AI may:  miss important KPIs or metrics,   misinterpret document tone or sentiment,   fail to identify all action items,   extract incomplete financial data,   misunderstand business context. Always verify AI output against original documents and consult professionals.",
      professionalAdviceWarning: " This tool does  not provide business consulting, strategic advice, or professional services. Do  not make business decisions based solely on our analysis. Always consult:  business consultants for strategic advice,   financial advisors for financial decisions,   auditors for audit reviews,   industry experts for specialized guidance. Business success requires professional strategic planning and expert advice.",
      liabilityLimitation: "We are  not responsible for:  business failures from decisions based on our analysis,   missed opportunities or risks,   financial losses,   strategic mistakes,   misinterpreted KPIs or metrics,   incomplete action item identification. Use this tool for preliminary review only -  not as a replacement for professional business consulting.",
      externalLinks: "Our service may link to third-party business resources, consulting services, or business tools. We are  not responsible for external content, services, or privacy practices. Review their terms before use.",
    },

    contact: {
      introduction: "Have questions about analyzing business documents? Need help with our service? We're here to assist.",
      email: "support@yappdf.ai",
      responseTime: "We typically respond within 24-48 hours on business days. For urgent technical issues, please mark your email as 'URGENT'.",
      supportedIssues: [
        "Technical issues with document upload or analysis",
        "Questions about KPI extraction or tone analysis",
        "Help understanding your analysis results",
        "Account and usage limit questions",
        "Privacy and security concerns",
        "Feature requests and feedback",
        "Bug reports",
      ],
    },

    about: {
      introduction: "AI-powered analysis for business reports, proposals, and audit documents.",
      mission: "Our mission is to help businesses and professionals understand their business documents better. Whether you're reviewing a quarterly report, analyzing a proposal, or examining an audit, we provide free AI tools to extract insights and identify action items.",
      whatWeDo: "We analyze business documents using advanced AI (Claude 3.5 Haiku) to extract KPIs, identify action items, analyze tone and sentiment, and summarize key findings. Our tools help business professionals quickly understand document content and make informed decisions.",
      whyWeExist: "Business documents are often lengthy, complex, and filled with data. Executives and managers need quick insights from reports, proposals, and audits. We built this tool to help business professionals extract key information quickly and identify actionable insights without spending hours reading through dense documents.",
      whoItsFor: [
        "Business executives reviewing quarterly and annual reports",
        "Managers analyzing proposals and business plans",
        "Auditors examining audit reports and findings",
        "Entrepreneurs reviewing business documents and contracts",
        "Consultants analyzing client documents and strategies",
        "Anyone who needs to extract insights from business documents quickly",
      ],
      features: [
        "AI-powered business document analysis",
        "KPI and metric extraction",
        "Action item and recommendation identification",
        "Tone and sentiment analysis",
        "Risk and opportunity detection",
        "Executive summary generation",
        "100% free with daily usage limits",
        "Enterprise-grade privacy - documents immediately deleted after processing",
      ],
      commitment: "We are committed to business privacy and data security. However, this tool is  not a substitute for professional business consulting or strategic advice.  always consult business advisors, consultants, and professionals for strategic decisions. We prioritize your security - business documents are processed in real-time in encrypted memory and immediately discarded to protect your confidential business information.",
    },
  },

  // Invoice Data Extractor (invoice.yappdf.ai)
  invoice: {
    privacy: {
      lastUpdated: "October 28, 2025",
      introduction: "At Invoice Data Extractor, we respect your privacy and understand the sensitive nature of invoice and receipt data. This policy explains how we handle your information when you use our free invoice data extraction service.",
      dataCollection: [
        
         
        "Document file names and sizes (not the content)",
        "Usage statistics (number of documents analyzed, timestamps)",
         
      ],
      dataUsage: [
        "To provide AI-powered invoice data extraction",
        
        "To prevent abuse and ensure fair usage",
        "To communicate important service updates",
        "To analyze aggregate usage patterns (anonymized)",
      ],
      dataStorage: "Your invoice and receipt content is never permanently stored. Documents are processed in real-time, data is extracted, and documents are immediately deleted from memory. Only metadata (filename, size, upload timestamp) is stored for usage tracking.",
      dataSharing: "We do  not sell, rent, or share your invoice data with third parties. Document content is sent to Anthropic's Claude API for AI analysis (covered under their privacy policy and data processing agreement). No human at YapPDF.ai ever sees your invoice content. Metadata may be shared with:   Anthropic (for AI processing - content only, immediately deleted), and service providers (for infrastructure, no document content).",
      userRights: [
         
         
        "Request data export (metadata only, no document content is stored)",
        "Opt out of analytics (contact us)",
        "Be informed of data breaches affecting your account",
      ],
      cookies: "We use essential cookies for session management, and security. No tracking or advertising cookies. You can disable cookies, but the service may  not function properly.",
      gdprCompliance: "For EU users: You have the right to access, rectify, erase, restrict processing, data portability, and object to processing under GDPR. Contact us at support@yappdf.ai for requests. Since we don't store document content, deletion requests apply to account metadata only.",
      contactInfo: "For privacy questions or data requests, email support@yappdf.ai with subject 'Privacy Request'.",
    },

    terms: {
      lastUpdated: "October 28, 2025",
      introduction: "These Terms of Service govern your use of Invoice Data Extractor (invoice.yappdf.ai), a free AI-powered invoice and receipt data extraction tool. By using this service, you agree to these terms.",
      serviceDescription: "Invoice Data Extractor analyzes invoices and receipts to extract vendor information, amounts, dates, taxes, and line items in Excel-ready format.     Analysis is powered by Anthropic's Claude 3.5 Haiku AI model.",
      userResponsibilities: [
        
        
        "Use the service only for legitimate invoice data extraction purposes",
        
        "Ensure you have legal right to upload and analyze the documents",
        "Understand this service provides data extraction,  not accounting advice",
        "Verify all extracted data against original documents",
         
      ],
      prohibitedUses: [
        "Uploading fraudulent or forged invoices",
        "Using the service for tax fraud or accounting fraud",
        "Attempting to reverse-engineer, hack, or exploit the service",
        "Uploading malware, viruses, or malicious code",
        "Using automated tools to scrape or abuse the service",
         
        "Relying on output as certified accounting records",
        "Uploading documents you don't have permission to analyze",
      ],
      intellectualProperty: "All AI-extracted data and analysis generated by our service are provided for your business use. You retain ownership of your uploaded documents. We claim no rights to your invoices or receipts. Our service, branding, and technology are protected by intellectual property laws.",
      limitationOfLiability: "This service provides data extraction only,  not accounting advice. We are  not responsible for accounting errors, tax filing mistakes, or financial decisions based on extracted data. We are  not liable for:  errors in data extraction,   incorrect amounts or calculations,   missed line items or taxes,   accounting mistakes,   tax penalties,   data breaches beyond our control.  ",
      disclaimer: "This service is for informational purposes only. It does  not constitute accounting advice, bookkeeping services, or tax preparation. Always verify extracted data against original documents and consult accountants for financial record-keeping. We make no guarantees about extraction accuracy or completeness. Use at your own risk.",
      termination: "We may suspend or terminate your access for violating these terms, abusing the service, or for any reason with notice. You may delete your account anytime. Upon termination, your data will be deleted within 30 days.",
      governingLaw: "These terms are governed by the laws of the United States. Disputes will be resolved in US courts. If any provision is invalid, the rest remains in effect.",
      changes: "We may update these terms with notice. Continued use after changes means you accept the new terms. Check this page regularly for updates.",
    },

    howItWorks: {
      introduction: "Invoice Data Extractor uses advanced AI to extract data from invoices and receipts. Here's how it works:",
      steps: [
        {
          number: 1,
          title: "Upload Your Invoice",
          description: "Upload an invoice or receipt in PDF format (max 2MB, 3 pages). Your document is encrypted during upload and processed securely.",
          icon: "",
        },
        {
          number: 2,
          title: "AI Data Extraction",
          description: "Our AI extracts vendor info, line items, amounts, taxes, dates, and formats everything in a structured format.",
          icon: "",
        },
        {
          number: 3,
          title: "Ask Questions",
          description: "Chat with the AI to ask specific questions about vendor details, amounts, dates, or any aspect of your invoice.",
          icon: "",
        },
      ],
      technicalDetails: "We use Groq's LLaMA model for invoice and receipt data extraction. The AI identifies structured data, preserves decimal precision, and formats output for easy use. Documents are immediately deleted after extraction.",
      security: [
        "Your PDFs are securely handled and never permanently stored.",
         "All data transmission is encrypted using HTTPS.",
         "We follow industry best practices for data security.",
      ],
      limitations: [
        "File size limit: Maximum 2MB",
        "Page limit: Up to 3 pages per PDF",
        "Supported files: Text-based PDFs only (no scanned images)",
      ]
    },

    disclaimer: {
      introduction: "Invoice Data Extractor is a data extraction tool,  not an accountant, bookkeeper, or tax professional. This disclaimer explains the limitations of our service.",
      noWarranty: "This service is provided   without warranties of any kind. We do  not guarantee accuracy of data extraction, amount calculations, or tax identification. AI may contain errors, omissions, or misinterpretations.",
      accuracyLimitation: "While we strive for accuracy, our AI may:  misread amounts or decimal places,   miss line items,   incorrectly identify tax amounts,   fail to extract all vendor information,   misinterpret invoice formats. Always verify all extracted data against original documents.",
      professionalAdviceWarning: "This tool does  not provide accounting advice, bookkeeping services, or tax preparation. Do  not rely on extracted data as certified accounting records. Always:  verify all extracted data manually,   consult accountants for bookkeeping,   use professional tax software for tax filing,   maintain original invoice records. Accurate financial record-keeping requires professional accounting services.",
      liabilityLimitation: "We are  not responsible for  accounting errors from incorrect data extraction,   tax penalties from missed amounts,   financial losses from calculation errors,   audit failures from incomplete records,   payment disputes from wrong amounts. Use this tool as a preliminary extraction aid only -  not as a replacement for professional accounting.",
      externalLinks: "Our service may link to third-party accounting software, bookkeeping services, or invoice tools. We are  not responsible for external content, services, or privacy practices. Review their terms before use.",
    },

    contact: {
      introduction: "Have questions about extracting invoice data? Need help with our service? We're here to assist.",
      email: "support@yappdf.ai",
      responseTime: "We typically respond within 24-48 hours on business days. For urgent technical issues, please mark your email as 'URGENT'.",
      supportedIssues: [
        "Technical issues with document upload or extraction",
        "Questions about extracted data accuracy",
        "Help understanding extracted invoice data",
        "Account and usage limit questions",
        "Privacy and security concerns",
        "Feature requests and feedback",
        "Bug reports",
      ],
    },

    about: {
      introduction: "AI-powered data extraction for invoices and receipts.",
      mission: "Our mission is to simplify invoice data extraction for businesses and individuals. Whether you're managing expenses, processing vendor invoices, or organizing receipts, we provide free AI tools to extract structured data quickly and accurately.",
      whatWeDo: "We analyze invoices and receipts using advanced AI (Claude 3.5 Haiku) to extract vendor information, line items, amounts, taxes, dates, and payment terms. Our tools convert unstructured invoice PDFs into Excel-ready structured data for easy accounting and bookkeeping.",
      whyWeExist: "Manual invoice data entry is time-consuming and error-prone. Small businesses and individuals waste hours extracting data from invoices for accounting. We built this tool to automate invoice data extraction and help users save time while maintaining accurate financial records.",
      whoItsFor: [
        "Small business owners processing vendor invoices",
        "Freelancers managing expense receipts",
        "Accountants handling client invoice data",
        "Finance teams organizing invoice records",
        "Anyone who needs to extract invoice data for Excel or accounting software",
        "Individuals tracking business expenses",
      ],
      features: [
        "AI-powered invoice and receipt data extraction",
        "Vendor name, address, and contact extraction",
        "Line item identification with quantities and prices",
        "Subtotal, tax, discount, and total amount extraction",
        "Invoice date and due date identification",
        "Excel-ready structured data format",
        "100% free with daily usage limits",
        "Complete privacy - documents immediately deleted after processing",
      ],
      commitment: "We are committed to data accuracy and privacy. However, this tool is  not a substitute for professional accounting or bookkeeping services.  always verify extracted data against original documents and consult accountants for financial record-keeping. We prioritize your security - invoices are processed in real-time in encrypted memory and immediately discarded to protect your sensitive financial data.",
    },
  },

  // Compliance Document Analyzer (compliance.yappdf.ai)
  compliance: {
    privacy: {
      lastUpdated: "October 28, 2025",
      introduction: "At Compliance Document Analyzer, we respect your privacy and understand the sensitive nature of compliance and regulatory documents. This policy explains how we handle your information when you use our free compliance document analysis service.",
      dataCollection: [
        
         
        "Document file names and sizes (not the content)",
        "Usage statistics (number of documents analyzed, timestamps)",
         
      ],
      dataUsage: [
        "To provide AI-powered compliance document analysis",
        
        "To prevent abuse and ensure fair usage",
        "To communicate important service updates",
        "To analyze aggregate usage patterns (anonymized)",
      ],
      dataStorage: "Your compliance document content is never permanently stored. Documents are processed in real-time, analyzed, and immediately deleted from memory. Only metadata (filename, size, upload timestamp) is stored for usage tracking.",
      dataSharing: "We do  not sell, rent, or share your compliance documents with third parties. Document content is sent to Anthropic's Claude API for AI analysis (covered under their privacy policy and data processing agreement). No human at YapPDF.ai ever sees your compliance document content. Metadata may be shared with:   Anthropic (for AI processing - content only, immediately deleted), and service providers (for infrastructure, no document content).",
      userRights: [
         
         
        "Request data export (metadata only, no document content is stored)",
        "Opt out of analytics (contact us)",
        "Be informed of data breaches affecting your account",
      ],
      cookies: "We use essential cookies for session management, and security. No tracking or advertising cookies. You can disable cookies, but the service may  not function properly.",
      gdprCompliance: "For EU users: You have the right to access, rectify, erase, restrict processing, data portability, and object to processing under GDPR. Contact us at support@yappdf.ai for requests. Since we don't store document content, deletion requests apply to account metadata only.",
      contactInfo: "For privacy questions or data requests, email support@yappdf.ai with subject 'Privacy Request'.",
    },

    terms: {
      lastUpdated: "October 28, 2025",
      introduction: "These Terms of Service govern your use of Compliance Document Analyzer (compliance.yappdf.ai), a free AI-powered compliance and regulatory document analysis tool. By using this service, you agree to these terms.",
      serviceDescription: "Compliance Document Analyzer analyzes compliance policies, audits, and regulatory documents to detect missing clauses, summarize requirements, and identify review areas.     Analysis is powered by Anthropic's Claude 3.5 Haiku AI model.",
      userResponsibilities: [
        
        
        "Use the service only for legitimate compliance document analysis purposes",
        
        "Ensure you have legal right to upload and analyze the documents",
        "Understand this service provides analysis,  not legal advice or compliance certification",
        "Verify all findings with compliance professionals and auditors",
         
      ],
      prohibitedUses: [
        "Uploading confidential documents without proper authorization",
        "Using the service as substitute for professional compliance audits",
        "Attempting to reverse-engineer, hack, or exploit the service",
        "Uploading malware, viruses, or malicious code",
        "Using automated tools to scrape or abuse the service",
         
        "Relying on output as compliance certification or legal approval",
        "Uploading documents you don't have permission to analyze",
      ],
      intellectualProperty: "All AI analysis and findings generated by our service are provided for your compliance review. You retain ownership of your uploaded documents. We claim no rights to your compliance documents. Our service, branding, and technology are protected by intellectual property laws.",
      limitationOfLiability: "This service provides document analysis only,  not legal advice or compliance certification. We are  not responsible for regulatory penalties, audit failures, or compliance violations based on our analysis. We are  not liable for:  errors in gap analysis,   missed compliance risks,   incorrect framework interpretations,   regulatory penalties,   audit failures,   data breaches beyond our control.  ",
      disclaimer: "NO COMPLIANCE CERTIFICATION: This service is for informational purposes only. It does  not constitute legal advice, compliance certification, or regulatory approval. Always consult compliance professionals, auditors, and legal counsel. We make no guarantees about analysis accuracy, completeness, or regulatory compliance. Use at your own risk.",
      termination: "We may suspend or terminate your access for violating these terms, abusing the service, or for any reason with notice. You may delete your account anytime. Upon termination, your data will be deleted within 30 days.",
      governingLaw: "These terms are governed by the laws of the United States. Disputes will be resolved in US courts. If any provision is invalid, the rest remains in effect.",
      changes: "We may update these terms with notice. Continued use after changes means you accept the new terms. Check this page regularly for updates.",
    },

    howItWorks: {
      introduction: "Compliance Document Analyzer uses advanced AI to analyze compliance and regulatory documents. Here's how it works:",
      steps: [
        {
          number: 1,
          title: "Upload Your Document",
          description: "Upload a compliance policy, audit report, or regulatory framework document in PDF format (max 2MB, 3 pages). Your document is encrypted during upload.",
          icon: "",
        },
        {
          number: 2,
          title: "AI Compliance Analysis",
          description: "Our AI analyzes the document against compliance frameworks, identifies missing clauses, detects red flags, and highlights review areas.",
          icon: "",
        },
        {
          number: 3,
          title: "Ask Questions",
          description: "Chat with the AI to ask specific questions about GDPR, HIPAA, ISO, SOC2, missing clauses, or any aspect of your compliance document.",
          icon: "",
        },
      ],
      technicalDetails: "We use Groq's LLaMA model for compliance and regulatory document analysis. The AI identifies policy gaps, compares against standard frameworks, and prioritizes findings by severity. Documents are immediately deleted after analysis.",
      security: [
        "Your PDFs are securely handled and never permanently stored.",
         "All data transmission is encrypted using HTTPS.",
         "We follow industry best practices for data security.",
      ],
      limitations: [
        "File size limit: Maximum 2MB",
        "Page limit: Up to 3 pages per PDF",
        "Supported files: Text-based PDFs only (no scanned images)",
      ]
    },

    disclaimer: {
      introduction: "Compliance Document Analyzer is a document analysis tool,  not a compliance auditor, legal advisor, or regulatory authority. This disclaimer explains the limitations of our service.",
      noWarranty: "This service is provided   without warranties of any kind. We do  not guarantee accuracy of gap analysis, red flag identification, or compliance framework interpretation. AI may contain errors, omissions, or misinterpretations of regulatory requirements.",
      accuracyLimitation: "While we strive for accuracy, our AI may:  miss critical compliance gaps,   incorrectly flag compliant sections,   misinterpret regulatory requirements,   fail to identify all red flags,   provide incomplete framework comparisons. Always verify all findings with compliance professionals and conduct formal audits.",
      professionalAdviceWarning: "NOT COMPLIANCE CERTIFICATION: This tool does  not provide legal advice, compliance certification, or regulatory approval. Do  not rely on this analysis for regulatory submissions or audit attestations. Always consult:  compliance professionals for gap assessments,   auditors for certification audits,   legal counsel for regulatory interpretations,   industry experts for sector-specific requirements. Regulatory compliance requires professional audits and legal guidance.",
      liabilityLimitation: "We are  not responsible for:  regulatory penalties from missed gaps,   audit failures,   compliance violations,   legal consequences from incorrect analysis,   financial losses from non-compliance,   reputational damage. Use this tool for preliminary review only -  not as a replacement for professional compliance audits.",
      externalLinks: "Our service may link to third-party compliance resources, audit services, or regulatory databases. We are  not responsible for external content, services, or privacy practices. Review their terms before use.",
    },

    contact: {
      introduction: "Have questions about analyzing compliance documents? Need help with our service? We're here to assist.",
      email: "support@yappdf.ai",
      responseTime: "We typically respond within 24-48 hours on business days. For urgent technical issues, please mark your email as 'URGENT'.",
      supportedIssues: [
        "Technical issues with document upload or analysis",
        "Questions about gap identification or red flags",
        "Help understanding compliance framework summaries",
        "Account and usage limit questions",
        "Privacy and security concerns",
        "Feature requests and feedback",
        "Bug reports",
      ],
    },

    about: {
      introduction: "AI-powered analysis for compliance policies, audits, and regulatory documents.",
      mission: "Our mission is to help organizations identify compliance gaps and strengthen their regulatory posture. Whether you're reviewing GDPR policies, HIPAA documentation, ISO 27001 controls, or SOC2 frameworks, we provide free AI tools to detect missing clauses and highlight areas needing attention.",
      whatWeDo: "We analyze compliance documents using advanced AI (Claude 3.5 Haiku) to identify missing clauses, detect policy gaps, summarize compliance requirements, flag potential risks, and recommend remediation priorities. Our tools help compliance teams quickly assess policy completeness and identify improvement areas.",
      whyWeExist: "Compliance documentation is complex and constantly evolving. Organizations struggle to identify gaps in their policies and ensure alignment with regulatory frameworks. We built this tool to help compliance teams conduct preliminary policy reviews and prioritize remediation efforts efficiently.",
      whoItsFor: [
        "Compliance officers reviewing policy documents",
        "Security teams assessing ISO 27001 or SOC2 controls",
        "Privacy professionals evaluating GDPR compliance",
        "Healthcare organizations reviewing HIPAA documentation",
        "IT teams preparing for compliance audits",
        "Anyone needing preliminary compliance gap analysis",
      ],
      features: [
        "AI-powered compliance document analysis",
        "Missing clause and gap identification",
        "Red flag and risk detection",
        "GDPR, HIPAA, ISO 27001, SOC2, PCI-DSS framework summaries",
        "Prioritized remediation recommendations",
        "Section-level review recommendations",
        "100% free with daily usage limits",
        "Complete confidentiality - documents immediately deleted after processing",
      ],
      commitment: "We are committed to regulatory privacy and data security. However, this tool is  not a substitute for professional compliance audits or legal advice.  always consult compliance professionals, auditors, and legal counsel for regulatory guidance and certification. We prioritize your security - compliance documents are processed in real-time in encrypted memory and immediately discarded to protect your sensitive regulatory information.",
    },
  },
};

/**
 * Get legal content based on tool subdomain
 */
export function getLegalContent(toolId: string): LegalContent {
  return LEGAL_CONTENT[toolId] || LEGAL_CONTENT.general;
}
