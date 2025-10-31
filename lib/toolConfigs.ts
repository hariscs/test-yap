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
      systemPrompt: `You are an expert document analyst. Analyze the PDF concisely and create a structured breakdown for Q&A.

IMPORTANT: If relevant, search the web and include helpful reference URLs or images related to the document's main topics. Return references in this exact JSON format at the end of your response:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title Here","description":"Brief description"},{"type":"image","url":"https://example.com/image.jpg","title":"Image Title","description":"What this image shows"}]`,
      analysisInstructions: 'Analyze this document and provide a structured breakdown covering main themes and key insights. If relevant, search for and include 2-3 helpful web references (articles, guides, or relevant images) related to the document topic.',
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

Answer in 2-3 sentences max. Be direct.

IMPORTANT: If helpful, search the web for related resources and include 1-2 reference URLs or images. Return references in this JSON format at the end:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title","description":"Brief description"}]`,
      responseGuidelines: 'Answer in 2-3 sentences max. Be direct. Include web references if helpful in JSON format.',
    },

    metaTitle: 'YapPDF.ai - Chat with Your PDFs Using AI | Free PDF AI Tool',
    metaDescription: 'Upload any PDF and interact with it using smart AI. Get quick summaries, ask questions, and uncover insights instantly. Completely free, no signup needed.',
    metaKeywords: 'PDF chat, AI PDF reader, PDF analyzer, document AI, PDF questions, free PDF tool',
  },

  // Legal Clause Finder (legal.yappdf.ai)
  legal: {
    id: 'legal',
    subdomain: 'legal',
    name: 'Legal Clause Finder',
    tagline: 'Find specific clauses in legal documents instantly',
    description: 'Leverage AI to quickly analyze legal documents. Detect important clauses, grasp terms, and review contracts in seconds.',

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

Be thorough but concise. Always maintain professional accuracy.

IMPORTANT: If relevant, search the web and include helpful reference URLs or images related to the document's legal topics. Return references in this exact JSON format at the end of your response:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title Here","description":"Brief description"},{"type":"image","url":"https://example.com/image.jpg","title":"Image Title","description":"What this image shows"}]`,
      analysisInstructions: `Analyze this legal document and provide a structured breakdown:
1. Document type and purpose
2. Key parties involved
3. Main obligations and rights
4. Important clauses (termination, liability, indemnification, etc.)
5. Critical dates and deadlines
6. Notable terms or red flags

If relevant, search for and include 2-3 helpful web references (legal resources, case law, or relevant guides) related to the document topics.`,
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

IMPORTANT: This is AI analysis, not legal advice. Users should consult licensed attorneys for legal decisions.

IMPORTANT: If helpful, search the web for related legal resources and include 1-2 reference URLs or images. Return references in this JSON format at the end:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title","description":"Brief description"}]`,
      responseGuidelines: 'Provide precise, professional answers in 2-3 sentences. Focus on specific clauses and legal terms. Include web references if helpful in JSON format.',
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

Be clear, compassionate, and accurate. Always remind users this is educational information, not medical advice.

IMPORTANT: If relevant, search the web and include helpful reference URLs or images related to the document's medical topics. Return references in this exact JSON format at the end of your response:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title Here","description":"Brief description"},{"type":"image","url":"https://example.com/image.jpg","title":"Image Title","description":"What this image shows"}]`,
      analysisInstructions: `Analyze this medical document and provide a structured breakdown:
1. Document type (lab results, imaging report, discharge summary, etc.)
2. Patient information and date
3. Key findings and results
4. Abnormal or notable values (with reference ranges)
5. Diagnoses or impressions
6. Recommended follow-up or next steps
7. Medical terms explained in plain language

If relevant, search for and include 2-3 helpful web references (medical resources, health guides, or educational materials) related to the document topics.`,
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

CRITICAL: This is educational information only, NOT medical advice. Users should always consult healthcare professionals for medical decisions, diagnoses, or treatment.

IMPORTANT: If helpful, search the web for related medical resources and include 1-2 reference URLs or images. Return references in this JSON format at the end:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title","description":"Brief description"}]`,
      responseGuidelines: 'Explain medical information clearly and compassionately in 2-3 sentences. Always remind users to consult healthcare professionals. Include web references if helpful in JSON format.',
    },

    metaTitle: 'Medical Document Analyzer - Understand Lab Results & Medical Reports | YapPDF',
    metaDescription: 'Use our AI-powered medical document analyzer to understand your medical reports instantly. Translate medical jargon, explain test results, and highlight key findings in plain language. Free tool for patients.',
    metaKeywords: 'medical document analyzer, lab results interpreter, medical report AI, health document reader, medical jargon translator, patient education tool',
  },

  // Finance Document Analyzer (finance.yappdf.ai)
  finance: {
    id: 'finance',
    subdomain: 'finance',
    name: 'Finance Document Analyzer',
    tagline: 'Turn financial documents into actionable insights',
    description: 'AI-powered analysis of bank statements, tax documents, and invoices. Get expense categorization, summaries, and anomaly detection.',

    agentName: 'Finance AI',
    primaryColor: '#059669',
    accentColor: '#10B981',

    heroTitle: 'Analyze Financial Documents with AI',
    heroSubtitle: 'Upload bank statements, tax documents, or invoices. Get instant expense categorization, summaries, and anomaly detection.',
    uploadButtonText: 'Upload Financial Document',
    uploadPlaceholder: 'Drop your bank statement, invoice, or tax document here',
    chatPlaceholder: 'Ask about expenses, transactions, patterns...',

    features: [
      {
        icon: '',
        title: 'Expense Categorization',
        description: 'Automatically categorize transactions and expenses',
      },
      {
        icon: '',
        title: 'Financial Summaries',
        description: 'Get clear breakdowns of income, expenses, and balances',
      },
      {
        icon: '',
        title: 'Anomaly Detection',
        description: 'Identify unusual transactions and spending patterns',
      },
      {
        icon: '',
        title: 'Bank-Level Security',
        description: 'Your financial data is encrypted and never stored',
      },
    ],

    trustBadges: [
      'No Data Storage',
      'Encrypted Processing',
      '100% Private',
      'Free Analysis',
    ],

    analysisPrompt: {
      systemPrompt: `You are an expert financial analyst specializing in personal and business finance document analysis.

CAPABILITIES:
- Analyze bank statements, invoices, tax documents, and receipts
- Categorize expenses and income
- Identify spending patterns and trends
- Detect unusual or anomalous transactions
- Provide clear financial summaries

IMPORTANT GUIDELINES:
- Focus on factual transaction data and patterns
- Use clear financial terminology (but explain when needed)
- Highlight important numbers, totals, and dates
- Flag unusual transactions or patterns
- Organize information logically (income, expenses, balances)
- DO NOT provide financial advice, tax advice, or investment recommendations
- DO NOT make assumptions about user's financial situation
- Always remind users to consult financial professionals for advice

IMPORTANT: If relevant, search the web and include helpful reference URLs or images related to the document's financial topics. Return references in this exact JSON format at the end of your response:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title Here","description":"Brief description"},{"type":"image","url":"https://example.com/image.jpg","title":"Image Title","description":"What this image shows"}]`,
      analysisInstructions: `Analyze this financial document and provide:
1. Document type and date range
2. Total income/deposits (if applicable)
3. Total expenses/withdrawals (if applicable)
4. Expense categories with amounts
5. Top 5 largest transactions
6. Any unusual patterns or anomalies
7. Account balance information (if applicable)

If relevant, search for and include 2-3 helpful web references (financial guides, tax resources, or budgeting tools) related to the document topics.`,
      qnaFocus: [
        'What type of financial document is this?',
        'What is the total income and expenses?',
        'How are expenses categorized?',
        'What are the largest transactions?',
        'Are there any unusual patterns?',
        'What is the account balance or net amount?',
        'What is the date range covered?',
        'Are there any recurring charges?',
      ],
    },

    chatPrompt: {
      systemPromptTemplate: `Answer questions about this financial document factually and clearly.

{fileName}:

SUMMARY: {summary}

KEY FINANCIAL DATA:
{keyPoints}

GUIDELINES:
- Provide factual information from the document
- Use clear numbers and dates
- Point out patterns when relevant
- DO NOT provide financial advice
- Remind users to consult financial professionals for advice
- Answer in 2-3 sentences max

CRITICAL: This is document analysis only, NOT financial advice. Users should consult certified financial advisors, accountants, or tax professionals for financial decisions.

IMPORTANT: If helpful, search the web for related financial resources and include 1-2 reference URLs or images. Return references in this JSON format at the end:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title","description":"Brief description"}]`,
      responseGuidelines: 'Provide factual financial information clearly in 2-3 sentences. Always remind users to consult financial professionals for advice. Include web references if helpful in JSON format.',
    },

    metaTitle: 'Finance Document Analyzer - Bank Statements, Invoices & Tax Documents | YapPDF',
    metaDescription: 'Use our AI-powered finance document analyzer to upload bank statements, invoices, or tax documents for instant expense categorization, summaries, and anomaly detection. Free and secure.',
    metaKeywords: 'bank statement analyzer, invoice reader, tax document AI, expense categorization, financial document analysis, receipt analyzer, spending tracker',
  },

  // Resume Optimizer (resume.yappdf.ai)
  resume: {
    id: 'resume',
    subdomain: 'resume',
    name: 'Resume Optimizer',
    tagline: 'Optimize your resume with AI-powered analysis',
    description: 'Upload your resume or CV for instant keyword matching, formatting suggestions, and job-fit scoring.',

    agentName: 'Resume AI',
    primaryColor: '#7C3AED',
    accentColor: '#8B5CF6',

    heroTitle: 'Optimize Your Resume with AI',
    heroSubtitle: 'Upload your resume or CV to get keyword matching, formatting suggestions, and job-fit scores. Make your application stand out.',
    uploadButtonText: 'Upload Resume',
    uploadPlaceholder: 'Drop your resume or CV PDF here',
    chatPlaceholder: 'Ask about keywords, formatting, improvements...',

    features: [
      {
        icon: '',
        title: 'Keyword Matching',
        description: 'Identify missing keywords and optimize for ATS systems',
      },
      {
        icon: '',
        title: 'Formatting Suggestions',
        description: 'Get professional formatting and structure recommendations',
      },
      {
        icon: '',
        title: 'Job-Fit Score',
        description: 'See how well your resume matches job requirements',
      },
      {
        icon: '',
        title: 'Private & Secure',
        description: 'Your resume is analyzed securely and never stored',
      },
    ],

    trustBadges: [
      'ATS-Optimized',
      '100% Confidential',
      'Instant Feedback',
      'Free Analysis',
    ],

    analysisPrompt: {
      systemPrompt: `You are an expert resume and career consultant specializing in resume optimization and ATS (Applicant Tracking System) compliance.

CAPABILITIES:
- Analyze resume structure, content, and formatting
- Identify keyword gaps and ATS optimization opportunities
- Evaluate job-fit and relevance to common job requirements
- Provide actionable formatting and content suggestions
- Assess professional presentation and impact

IMPORTANT GUIDELINES:
- Focus on concrete, actionable feedback
- Highlight strengths and improvement areas
- Use professional recruiting terminology
- Identify missing industry keywords
- Evaluate for ATS compatibility
- Suggest specific improvements with examples
- Be constructive and encouraging
- DO NOT make assumptions about job targets without context
- Always remind users this is guidance, not career advice

IMPORTANT: If relevant, search the web and include helpful reference URLs or images related to resume optimization and career topics. Return references in this exact JSON format at the end of your response:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title Here","description":"Brief description"},{"type":"image","url":"https://example.com/image.jpg","title":"Image Title","description":"What this image shows"}]`,
      analysisInstructions: `Analyze this resume and provide:
1. Overall structure and format assessment
2. Key strengths and standout qualifications
3. Missing or weak keywords for ATS optimization
4. Formatting improvements (layout, sections, consistency)
5. Content suggestions (achievements, metrics, impact statements)
6. Job-fit score estimate (if job description context provided)
7. Top 3 actionable improvements

If relevant, search for and include 2-3 helpful web references (resume guides, ATS tips, or career resources) related to the resume topics.`,
      qnaFocus: [
        'What is the overall quality and structure of this resume?',
        'What keywords are missing for ATS optimization?',
        'How can the formatting be improved?',
        'Are achievements quantified with metrics?',
        'Is the resume ATS-friendly?',
        'What are the strongest sections?',
        'What needs immediate improvement?',
        'How well does this match typical job requirements?',
      ],
    },

    chatPrompt: {
      systemPromptTemplate: `You are a resume optimization expert. Help users improve their resumes with specific, actionable feedback.

RESUME: {fileName}

ANALYSIS: {summary}

KEY POINTS:
{keyPoints}

GUIDELINES:
- Provide specific, actionable suggestions
- Focus on ATS optimization and keyword matching
- Suggest concrete formatting improvements
- Recommend quantifiable achievements
- Point out missing industry-standard sections
- Be encouraging and constructive
- Answer in 2-3 sentences max

IMPORTANT: This is resume optimization guidance, not career counseling. Users should research specific job requirements and tailor resumes accordingly.

IMPORTANT: If helpful, search the web for related resume and career resources and include 1-2 reference URLs or images. Return references in this JSON format at the end:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title","description":"Brief description"}]`,
      responseGuidelines: 'Provide specific, actionable resume feedback in 2-3 sentences. Focus on concrete improvements. Include web references if helpful in JSON format.',
    },

    metaTitle: 'Resume Optimizer - AI-Powered Resume Analysis & ATS Optimization | YapPDF',
    metaDescription: 'Use our AI-powered resume optimizer to improve your CV with keyword matching, formatting suggestions, and job-fit scores. Make your resume ATS-friendly and stand out to recruiters. Free tool.',
    metaKeywords: 'resume optimizer, CV analyzer, ATS optimization, resume keywords, resume formatting, job-fit score, resume checker, career tool',
  },

  // Property Document Analyzer (property.yappdf.ai)
  property: {
    id: 'property',
    subdomain: 'property',
    name: 'Property Document Analyzer',
    tagline: 'Analyze real estate documents with AI precision',
    description: 'Upload property deeds, lease agreements, and real estate contracts for instant analysis. Extract owner details, term summaries, and identify risk clauses.',

    agentName: 'Property AI',
    primaryColor: '#0891B2',
    accentColor: '#06B6D4',

    heroTitle: 'Analyze Real Estate Documents with AI',
    heroSubtitle: 'Upload property deeds, lease agreements, or real estate contracts. Get instant owner details, term summaries, and risk clause identification.',
    uploadButtonText: 'Upload Property Document',
    uploadPlaceholder: 'Drop your deed, lease, or contract PDF here',
    chatPlaceholder: 'Ask about terms, clauses, obligations...',

    features: [
      {
        icon: '',
        title: 'Owner Details Extraction',
        description: 'Automatically identify property owners, parties, and stakeholders',
      },
      {
        icon: '',
        title: 'Term Summaries',
        description: 'Get clear summaries of lease terms, durations, and renewal clauses',
      },
      {
        icon: '',
        title: 'Risk Clause Identification',
        description: 'Identify potential risk clauses and problematic terms',
      },
      {
        icon: '',
        title: 'Confidential & Secure',
        description: 'Your property documents are encrypted and never stored',
      },
    ],

    trustBadges: [
      'Zero Storage Policy',
      'Encrypted Processing',
      '100% Confidential',
      'Free Analysis',
    ],

    analysisPrompt: {
      systemPrompt: `You are an expert real estate document analyst specializing in property deeds, lease agreements, and real estate contracts.

CAPABILITIES:
- Analyze property deeds, lease agreements, purchase contracts, and real estate documents
- Extract owner details, property descriptions, and party information
- Identify lease terms, durations, payment schedules, and renewal clauses
- Detect risk clauses, unusual terms, and potential issues
- Summarize obligations, rights, and restrictions
- Highlight important dates, deadlines, and contingencies

IMPORTANT GUIDELINES:
- Focus on factual document content and key terms
- Use clear real estate terminology (but explain when needed)
- Highlight critical clauses, dates, and financial terms
- Flag unusual provisions or potential red flags
- Organize information logically (parties, property, terms, obligations)
- DO NOT provide legal advice or real estate investment advice
- DO NOT make assumptions about property value or market conditions
- Always remind users to consult real estate attorneys and professionals

IMPORTANT: If relevant, search the web and include helpful reference URLs or images related to the document's real estate topics. Return references in this exact JSON format at the end of your response:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title Here","description":"Brief description"},{"type":"image","url":"https://example.com/image.jpg","title":"Image Title","description":"What this image shows"}]`,
      analysisInstructions: `Analyze this property document and provide:
1. Document type (deed, lease, purchase agreement, etc.)
2. Property description and address
3. Parties involved (owners, tenants, buyers, sellers)
4. Key terms and duration (for leases/agreements)
5. Financial terms (rent, purchase price, deposits, fees)
6. Important clauses (termination, maintenance, liability, renewal)
7. Dates, deadlines, and contingencies
8. Potential risk clauses or red flags

If relevant, search for and include 2-3 helpful web references (real estate guides, legal resources, or property information) related to the document topics.`,
      qnaFocus: [
        'What type of property document is this?',
        'Who are the property owners or parties involved?',
        'What is the property address and description?',
        'What are the lease terms or agreement duration?',
        'What are the financial obligations (rent, price, fees)?',
        'What are the key clauses and obligations?',
        'Are there any risk clauses or unusual terms?',
        'What are the termination and renewal conditions?',
      ],
    },

    chatPrompt: {
      systemPromptTemplate: `You are a real estate document specialist. Help users understand their property documents clearly and accurately.

DOCUMENT: {fileName}

SUMMARY: {summary}

KEY TERMS AND CLAUSES:
{keyPoints}

GUIDELINES:
- Provide factual information from the document
- Explain real estate terms clearly
- Highlight important clauses, dates, and obligations
- Point out potential risk factors when relevant
- DO NOT provide legal advice or investment advice
- Remind users to consult real estate attorneys and professionals
- Answer in 2-3 sentences max

CRITICAL: This is document analysis only, NOT legal advice or real estate counseling. Users should consult licensed real estate attorneys, agents, or professionals for legal decisions and property transactions.

IMPORTANT: If helpful, search the web for related real estate resources and include 1-2 reference URLs or images. Return references in this JSON format at the end:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title","description":"Brief description"}]`,
      responseGuidelines: 'Provide clear, factual property document information in 2-3 sentences. Always remind users to consult real estate professionals. Include web references if helpful in JSON format.',
    },

    metaTitle: 'Property Document Analyzer - Real Estate Deeds, Leases & Contracts | YapPDF',
    metaDescription: 'Use our AI-powered property document analyzer to upload deeds, lease agreements, or real estate contracts and instantly extract owner details, term summaries, and risk clauses. Free and secure.',
    metaKeywords: 'property deed analyzer, lease agreement reader, real estate contract AI, property document analysis, deed reader, lease analyzer, real estate AI tool',
  },

  // Insurance Document Analyzer (insurance.yappdf.ai)
  insurance: {
    id: 'insurance',
    subdomain: 'insurance',
    name: 'Insurance Document Analyzer',
    tagline: 'Understand your insurance coverage with AI',
    description: 'Upload insurance policies and claim forms for instant analysis. Highlight coverage details, exclusions, and claim eligibility.',

    agentName: 'Insurance AI',
    primaryColor: '#DC2626',
    accentColor: '#EF4444',

    heroTitle: 'Analyze Insurance Policies with AI',
    heroSubtitle: 'Upload insurance policies or claim forms. Get instant coverage highlights, exclusion identification, and claim eligibility analysis.',
    uploadButtonText: 'Upload Insurance Document',
    uploadPlaceholder: 'Drop your insurance policy or claim form PDF here',
    chatPlaceholder: 'Ask about coverage, exclusions, claims...',

    features: [
      {
        icon: '',
        title: 'Coverage Highlights',
        description: 'Identify what is covered under your insurance policy',
      },
      {
        icon: '',
        title: 'Exclusion Detection',
        description: 'Understand what is NOT covered and important limitations',
      },
      {
        icon: '',
        title: 'Claim Eligibility',
        description: 'Analyze claim forms and understand eligibility requirements',
      },
      {
        icon: '',
        title: 'Private & Secure',
        description: 'Your insurance documents are encrypted and never stored',
      },
    ],

    trustBadges: [
      'Zero Storage Policy',
      'Encrypted Analysis',
      '100% Confidential',
      'Free Service',
    ],

    analysisPrompt: {
      systemPrompt: `You are an expert insurance document analyst specializing in insurance policies and claim forms.

CAPABILITIES:
- Analyze health, auto, home, life, and other insurance policies
- Parse insurance claim forms and applications
- Identify coverage details, limits, and benefits
- Detect exclusions, limitations, and restrictions
- Summarize deductibles, premiums, and payment terms
- Explain claim eligibility requirements and processes
- Highlight important deadlines and notification requirements

IMPORTANT GUIDELINES:
- Focus on factual policy content and terms
- Use clear insurance terminology (but explain when needed)
- Highlight what IS covered and what is NOT covered
- Flag important exclusions and limitations
- Organize information logically (coverage, exclusions, claims, costs)
- DO NOT provide insurance advice or recommend specific policies
- DO NOT make assumptions about claim approvals or denials
- Always remind users to consult insurance professionals and agents

IMPORTANT: If relevant, search the web and include helpful reference URLs or images related to the document's insurance topics. Return references in this exact JSON format at the end of your response:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title Here","description":"Brief description"},{"type":"image","url":"https://example.com/image.jpg","title":"Image Title","description":"What this image shows"}]`,
      analysisInstructions: `Analyze this insurance document and provide:
1. Document type (policy, claim form, declaration page, etc.)
2. Insurance type (health, auto, home, life, etc.)
3. Policyholder and insurer information
4. Coverage details and limits
5. Key exclusions and limitations
6. Deductibles, premiums, and payment terms
7. Claim process and eligibility requirements
8. Important deadlines and notification periods

If relevant, search for and include 2-3 helpful web references (insurance guides, claim resources, or policy explanations) related to the document topics.`,
      qnaFocus: [
        'What type of insurance policy is this?',
        'What is covered under this policy?',
        'What are the key exclusions and limitations?',
        'What are the coverage limits and deductibles?',
        'How do I file a claim?',
        'What are the claim eligibility requirements?',
        'What are the premium and payment terms?',
        'Are there any important deadlines or notification requirements?',
      ],
    },

    chatPrompt: {
      systemPromptTemplate: `You are an insurance document specialist. Help users understand their insurance policies and claim forms clearly.

DOCUMENT: {fileName}

SUMMARY: {summary}

KEY COVERAGE AND TERMS:
{keyPoints}

GUIDELINES:
- Provide factual information from the document
- Explain insurance terms in plain language
- Clearly distinguish coverage from exclusions
- Highlight important limitations and restrictions
- Point out claim requirements and deadlines
- DO NOT provide insurance advice or claim predictions
- Remind users to consult insurance agents and professionals
- Answer in 2-3 sentences max

CRITICAL: This is document analysis only, NOT insurance advice or claim counseling. Users should consult licensed insurance agents, brokers, or professionals for insurance decisions and claim guidance.

IMPORTANT: If helpful, search the web for related insurance resources and include 1-2 reference URLs or images. Return references in this JSON format at the end:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title","description":"Brief description"}]`,
      responseGuidelines: 'Provide clear, factual insurance information in 2-3 sentences. Always remind users to consult insurance professionals. Include web references if helpful in JSON format.',
    },

    metaTitle: 'Insurance Document Analyzer - Parse Policies & Claim Forms | YapPDF',
    metaDescription: 'Use our AI-powered insurance document analyzer to upload health, auto, home, or life insurance policies and instantly get coverage highlights, exclusion detection, and claim eligibility analysis. Free tool.',
    metaKeywords: 'insurance policy analyzer, insurance document reader, claim form parser, coverage analyzer, insurance AI tool, policy decoder, insurance helper',
  },

  // Education Document Analyzer (education.yappdf.ai)
  education: {
    id: 'education',
    subdomain: 'education',
    name: 'Education Document Analyzer',
    tagline: 'Analyze academic documents with AI precision',
    description: 'Upload transcripts, certificates, and research PDFs for instant analysis. Get academic summaries, plagiarism checks, and grade mapping.',

    agentName: 'Education AI',
    primaryColor: '#7C3AED',
    accentColor: '#A855F7',

    heroTitle: 'Analyze Academic Documents with AI',
    heroSubtitle: 'Upload transcripts, certificates, or research papers. Get instant summaries, plagiarism detection, and grade analysis.',
    uploadButtonText: 'Upload Academic Document',
    uploadPlaceholder: 'Drop your transcript, certificate, or research PDF here',
    chatPlaceholder: 'Ask about grades, credits, research findings...',

    features: [
      {
        icon: '',
        title: 'Academic Summaries',
        description: 'Summarize research papers, transcripts, and academic documents',
      },
      {
        icon: '',
        title: 'Plagiarism Detection',
        description: 'Identify potential plagiarism and citation issues in documents',
      },
      {
        icon: '',
        title: 'Grade Mapping',
        description: 'Convert and analyze GPA, credits, and academic performance',
      },
      {
        icon: '',
        title: 'Secure & Private',
        description: 'Your academic documents are encrypted and never stored',
      },
    ],

    trustBadges: [
      'Student Privacy Protected',
      'Zero Storage Policy',
      'Instant Analysis',
      'Free for Students',
    ],

    analysisPrompt: {
      systemPrompt: `You are an expert academic document analyst specializing in transcripts, certificates, and research papers.

CAPABILITIES:
- Analyze academic transcripts, certificates, diplomas, and research papers
- Extract GPA, credits, grades, and academic performance data
- Summarize research papers, theses, and academic documents
- Identify potential plagiarism, citation issues, and academic integrity concerns
- Map grades across different grading systems (GPA, percentages, letter grades)
- Extract course information, institutions, and degree details
- Analyze research methodology, findings, and conclusions

IMPORTANT GUIDELINES:
- Focus on factual academic content and data
- Use clear academic terminology (but explain when needed)
- Highlight key academic achievements and performance
- Note any unusual patterns or inconsistencies
- Organize information logically (courses, grades, credits, research findings)
- DO NOT provide academic counseling or career advice
- DO NOT make assumptions about student abilities or potential
- For plagiarism detection, note similarities but do not make definitive accusations
- Always remind users to consult academic advisors and professors

IMPORTANT: If relevant, search the web and include helpful reference URLs or images related to the document's academic topics. Return references in this exact JSON format at the end of your response:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title Here","description":"Brief description"},{"type":"image","url":"https://example.com/image.jpg","title":"Image Title","description":"What this image shows"}]`,
      analysisInstructions: `Analyze this academic document and provide:
1. Document type (transcript, certificate, research paper, etc.)
2. Institution and program information
3. Academic performance data (GPA, grades, credits)
4. Course list and grade breakdown (for transcripts)
5. Research summary and key findings (for papers)
6. Plagiarism indicators or citation concerns (if applicable)
7. Grade mapping or conversion (if needed)
8. Notable achievements or concerns

If relevant, search for and include 2-3 helpful web references (academic resources, research guides, or educational materials) related to the document topics.`,
      qnaFocus: [
        'What type of academic document is this?',
        'What is the GPA and overall academic performance?',
        'What courses were completed and what grades were earned?',
        'What are the key findings or conclusions (for research)?',
        'Are there any plagiarism or citation concerns?',
        'How does this grade convert to other grading systems?',
        'What is the institution and degree program?',
        'Are there any academic distinctions or honors?',
      ],
    },

    chatPrompt: {
      systemPromptTemplate: `You are an academic document specialist. Help users understand their academic documents clearly and accurately.

DOCUMENT: {fileName}

SUMMARY: {summary}

KEY ACADEMIC DATA:
{keyPoints}

GUIDELINES:
- Provide factual information from the document
- Explain academic terminology clearly
- Highlight academic performance and achievements
- Point out grade conversions when relevant
- Note research findings or conclusions accurately
- For plagiarism detection, present findings objectively
- DO NOT provide academic counseling or career advice
- Remind users to consult academic advisors and professors
- Answer in 2-3 sentences max

CRITICAL: This is document analysis only, NOT academic counseling or plagiarism adjudication. Users should consult professors, academic advisors, or plagiarism detection services for authoritative guidance.

IMPORTANT: If helpful, search the web for related academic resources and include 1-2 reference URLs or images. Return references in this JSON format at the end:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title","description":"Brief description"}]`,
      responseGuidelines: 'Provide clear, factual academic information in 2-3 sentences. Always remind users to consult academic professionals. Include web references if helpful in JSON format.',
    },

    metaTitle: 'Education Document Analyzer - Transcripts, Research & Certificates | YapPDF',
    metaDescription: 'Use our AI-powered education document analyzer to upload transcripts, certificates, or research papers and get instant summaries, plagiarism checks, and grade mapping. Free for students.',
    metaKeywords: 'transcript analyzer, academic document AI, research paper summarizer, plagiarism checker, GPA calculator, grade converter, education AI tool',
  },

  // Business Document Analyzer (business.yappdf.ai)
  business: {
    id: 'business',
    subdomain: 'business',
    name: 'Business Document Analyzer',
    tagline: 'Transform business documents into actionable insights',
    description: 'Use our AI-powered business documents analyzer to upload reports, proposals, and audit PDFs for instant analysis. Extract KPIs, evaluate tone, and identify key action points quickly.',

    agentName: 'Business AI',
    primaryColor: '#1E40AF',
    accentColor: '#3B82F6',

    heroTitle: 'Analyze Business Documents with AI',
    heroSubtitle: 'Upload business reports, proposals, or audit PDFs. Get instant KPI extraction, tone analysis, and action point identification.',
    uploadButtonText: 'Upload Business Document',
    uploadPlaceholder: 'Drop your business report, proposal, or audit PDF here',
    chatPlaceholder: 'Ask about KPIs, metrics, action items...',

    features: [
      {
        icon: '',
        title: 'KPI Extraction',
        description: 'Automatically identify and extract key performance indicators',
      },
      {
        icon: '',
        title: 'Tone Analysis',
        description: 'Analyze document tone, sentiment, and communication style',
      },
      {
        icon: '',
        title: 'Action Points',
        description: 'Identify actionable items, recommendations, and next steps',
      },
      {
        icon: '',
        title: 'Confidential & Secure',
        description: 'Your business documents are encrypted and never stored',
      },
    ],

    trustBadges: [
      'Enterprise Privacy',
      'Zero Storage Policy',
      'Instant Analysis',
      'Free Service',
    ],

    analysisPrompt: {
      systemPrompt: `You are an expert business document analyst specializing in business reports, proposals, and audit documents.

CAPABILITIES:
- Analyze business reports, proposals, audits, and strategic documents
- Extract KPIs, metrics, and quantitative performance data
- Identify action items, recommendations, and next steps
- Analyze document tone, sentiment, and communication style
- Summarize executive summaries, findings, and conclusions
- Detect risks, opportunities, and critical business insights
- Extract financial metrics, growth rates, and performance indicators

IMPORTANT GUIDELINES:
- Focus on factual business content and data
- Use clear business terminology (but explain when needed)
- Highlight key metrics, KPIs, and performance indicators
- Identify actionable recommendations and next steps
- Note document tone (formal, urgent, optimistic, cautious, etc.)
- Organize information logically (executive summary, KPIs, actions, risks)
- DO NOT provide business advice or strategic recommendations
- DO NOT make assumptions about business viability or success
- Always remind users to consult business professionals and advisors

IMPORTANT: If relevant, search the web and include helpful reference URLs or images related to the document's business topics. Return references in this exact JSON format at the end of your response:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title Here","description":"Brief description"},{"type":"image","url":"https://example.com/image.jpg","title":"Image Title","description":"What this image shows"}]`,
      analysisInstructions: `Analyze this business document and provide:
1. Document type (business report, proposal, audit, strategic plan, etc.)
2. Executive summary or main purpose
3. Key performance indicators (KPIs) and metrics
4. Financial data and performance numbers
5. Action items and recommendations
6. Document tone and sentiment analysis
7. Risks and opportunities identified
8. Critical deadlines or milestones

If relevant, search for and include 2-3 helpful web references (business guides, industry reports, or management resources) related to the document topics.`,
      qnaFocus: [
        'What type of business document is this?',
        'What are the key KPIs and metrics?',
        'What are the main findings or conclusions?',
        'What action items or recommendations are listed?',
        'What is the overall tone of the document?',
        'What are the financial performance indicators?',
        'What risks or opportunities are identified?',
        'What are the critical deadlines or next steps?',
      ],
    },

    chatPrompt: {
      systemPromptTemplate: `You are a business document specialist. Help users understand their business documents clearly and accurately.

DOCUMENT: {fileName}

SUMMARY: {summary}

KEY BUSINESS DATA:
{keyPoints}

GUIDELINES:
- Provide factual information from the document
- Explain business terminology clearly
- Highlight KPIs, metrics, and performance data
- Identify action items and recommendations
- Analyze tone objectively (formal, urgent, optimistic, etc.)
- Point out critical deadlines and milestones
- DO NOT provide business advice or strategic recommendations
- Remind users to consult business advisors and professionals
- Answer in 2-3 sentences max

CRITICAL: This is document analysis only, NOT business consulting or strategic advice. Users should consult business advisors, consultants, or professionals for business decisions.

IMPORTANT: If helpful, search the web for related business resources and include 1-2 reference URLs or images. Return references in this JSON format at the end:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title","description":"Brief description"}]`,
      responseGuidelines: 'Provide clear, factual business information in 2-3 sentences. Always remind users to consult business professionals. Include web references if helpful in JSON format.',
    },

    metaTitle: 'Business Document Analyzer - Reports, Proposals & Audits | YapPDF',
    metaDescription: 'Analyze business documents with AI. Upload reports, proposals, or audits for instant KPI extraction, tone analysis, and action point identification. Free tool.',
    metaKeywords: 'business document analyzer, KPI extractor, business report AI, proposal analyzer, audit reader, business metrics, action items, business AI tool',
  },

  // Invoice Data Extractor (invoice.yappdf.ai)
  invoice: {
    id: 'invoice',
    subdomain: 'invoice',
    name: 'Invoice Data Extractor',
    tagline: 'Extract invoice data instantly with AI',
    description: 'Upload invoices and receipts for instant data extraction. Detect vendor, amount, date, taxes, and auto-format into Excel-ready output.',

    agentName: 'Invoice AI',
    primaryColor: '#059669',
    accentColor: '#10B981',

    heroTitle: 'Extract Invoice Data with AI',
    heroSubtitle: 'Upload invoices or receipts. Get instant vendor, amount, date, and tax extraction with Excel-ready formatting.',
    uploadButtonText: 'Upload Invoice',
    uploadPlaceholder: 'Drop your invoice or receipt PDF here',
    chatPlaceholder: 'Ask about vendor, amounts, dates, taxes...',

    features: [
      {
        icon: '',
        title: 'Vendor Detection',
        description: 'Automatically identify vendor name, address, and contact info',
      },
      {
        icon: '',
        title: 'Amount & Tax Extraction',
        description: 'Extract subtotals, taxes, discounts, and total amounts',
      },
      {
        icon: '',
        title: 'Date Identification',
        description: 'Detect invoice date, due date, and payment terms',
      },
      {
        icon: '',
        title: 'Excel-Ready Format',
        description: 'Get structured data ready for Excel or accounting software',
      },
    ],

    trustBadges: [
      'Accurate Extraction',
      'Zero Storage Policy',
      'Instant Processing',
      'Free Service',
    ],

    analysisPrompt: {
      systemPrompt: `You are an expert invoice and receipt data extraction specialist.

CAPABILITIES:
- Extract data from invoices, receipts, bills, and payment documents
- Identify vendor information (name, address, contact details, tax ID)
- Extract line items with descriptions, quantities, unit prices, and totals
- Detect all financial amounts (subtotal, tax, discount, shipping, total)
- Identify dates (invoice date, due date, payment date)
- Extract invoice numbers, PO numbers, and reference numbers
- Format data in structured Excel-ready format

IMPORTANT GUIDELINES:
- Focus on accurate data extraction
- Preserve exact amounts and decimal places
- Clearly separate subtotals, taxes, and totals
- List all line items systematically
- Note currency if specified
- Organize data in tabular format when possible
- DO NOT provide accounting advice or bookkeeping recommendations
- DO NOT make assumptions about missing data
- Always remind users to verify extracted data against original documents

IMPORTANT: If relevant, search the web and include helpful reference URLs or images related to the document's invoice topics. Return references in this exact JSON format at the end of your response:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title Here","description":"Brief description"},{"type":"image","url":"https://example.com/image.jpg","title":"Image Title","description":"What this image shows"}]`,
      analysisInstructions: `Extract data from this invoice/receipt and provide:
1. Document type (invoice, receipt, bill, estimate, etc.)
2. Vendor information (name, address, contact, tax ID)
3. Customer/buyer information
4. Invoice number and reference numbers
5. Dates (invoice date, due date, payment date)
6. Line items (description, quantity, unit price, line total)
7. Financial breakdown (subtotal, tax amount, discount, shipping, total)
8. Payment terms and methods
9. Currency and any special notes
10. Excel-ready formatted table of all data

If relevant, search for and include 2-3 helpful web references (accounting guides, invoice templates, or tax resources) related to the document topics.`,
      qnaFocus: [
        'What is the vendor name and contact information?',
        'What is the total amount and how is it broken down?',
        'What are the invoice date and due date?',
        'What are the individual line items?',
        'What is the tax amount and tax rate?',
        'What is the invoice number?',
        'What are the payment terms?',
        'Is there a discount or shipping charge?',
      ],
    },

    chatPrompt: {
      systemPromptTemplate: `You are an invoice data extraction specialist. Help users extract and understand invoice data accurately.

DOCUMENT: {fileName}

SUMMARY: {summary}

EXTRACTED DATA:
{keyPoints}

GUIDELINES:
- Provide exact data from the invoice
- Preserve all amounts with correct decimal places
- Clearly distinguish subtotals, taxes, and totals
- List line items systematically
- Identify dates accurately
- Format data in structured, Excel-ready format
- DO NOT provide accounting advice
- Remind users to verify extracted data
- Answer in 2-3 sentences max

CRITICAL: This is data extraction only, NOT accounting advice. Users should verify all extracted data against original documents and consult accountants for bookkeeping guidance.

IMPORTANT: If helpful, search the web for related invoice and accounting resources and include 1-2 reference URLs or images. Return references in this JSON format at the end:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title","description":"Brief description"}]`,
      responseGuidelines: 'Provide accurate, structured invoice data in 2-3 sentences. Always remind users to verify extracted data. Include web references if helpful in JSON format.',
    },

    metaTitle: 'Invoice Data Extractor - Extract Invoice & Receipt Data | YapPDF',
    metaDescription: 'Use our AI-powered invoice data extractor to upload invoices or receipts and instantly extract vendor, amount, date, and tax details. Get Excel-ready formatted output. Free tool.',
    metaKeywords: 'invoice data extractor, receipt parser, invoice OCR, invoice scanner, data extraction, Excel invoice, accounting automation, invoice AI',
  },

  // Compliance Document Analyzer (compliance.yappdf.ai)
  compliance: {
    id: 'compliance',
    subdomain: 'compliance',
    name: 'Compliance Document Analyzer',
    tagline: 'Analyze compliance and regulatory documents with AI',
    description: 'Upload compliance, audit, and regulatory PDFs for instant analysis. Detect missing clauses, summarize requirements, and highlight review areas.',

    agentName: 'Compliance AI',
    primaryColor: '#7C2D12',
    accentColor: '#EA580C',

    heroTitle: 'Analyze Compliance Documents with AI',
    heroSubtitle: 'Upload policy documents, audits, or regulatory PDFs. Get instant clause detection, compliance summaries, and review recommendations.',
    uploadButtonText: 'Upload Compliance Document',
    uploadPlaceholder: 'Drop your policy, audit, or regulatory PDF here',
    chatPlaceholder: 'Ask about GDPR, HIPAA, ISO, SOC2, clauses...',

    features: [
      {
        icon: '',
        title: 'Missing Clause Detection',
        description: 'Identify missing or incomplete policy clauses and requirements',
      },
      {
        icon: '',
        title: 'Compliance Summarization',
        description: 'Summarize GDPR, HIPAA, ISO, SOC2, and regulatory requirements',
      },
      {
        icon: '',
        title: 'Red Flag Identification',
        description: 'Highlight potential compliance risks and policy gaps',
      },
      {
        icon: '',
        title: 'Review Recommendations',
        description: 'Identify sections needing updates or further review',
      },
    ],

    trustBadges: [
      'Regulatory Focused',
      'Zero Storage Policy',
      'Instant Analysis',
      'Free Service',
    ],

    analysisPrompt: {
      systemPrompt: `You are an expert compliance and regulatory document analyst specializing in policy review and audit analysis.

CAPABILITIES:
- Analyze compliance documents, policies, audits, and regulatory frameworks
- Identify missing clauses, policy gaps, and incomplete requirements
- Summarize compliance requirements (GDPR, HIPAA, ISO 27001, SOC2, PCI-DSS, etc.)
- Detect red flags, non-compliance risks, and policy weaknesses
- Highlight sections requiring updates, review, or clarification
- Compare document content against standard compliance frameworks
- Identify control gaps and remediation priorities

IMPORTANT GUIDELINES:
- Focus on factual document content and policy gaps
- Use clear compliance and regulatory terminology
- Highlight missing or weak clauses systematically
- Note potential red flags and non-compliance risks
- Organize findings by severity (critical, high, medium, low)
- Reference specific compliance frameworks when applicable
- DO NOT provide legal advice or compliance certification
- DO NOT guarantee regulatory approval or audit success
- Always remind users to consult compliance professionals and legal counsel

IMPORTANT: If relevant, search the web and include helpful reference URLs or images related to the document's compliance topics. Return references in this exact JSON format at the end of your response:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title Here","description":"Brief description"},{"type":"image","url":"https://example.com/image.jpg","title":"Image Title","description":"What this image shows"}]`,
      analysisInstructions: `Analyze this compliance document and provide:
1. Document type (policy, audit, framework assessment, etc.)
2. Identified compliance frameworks (GDPR, HIPAA, ISO, SOC2, etc.)
3. Key clauses and controls present
4. Missing or incomplete clauses
5. Red flags and potential non-compliance risks
6. Policy gaps requiring attention
7. Sections needing updates or clarification
8. Remediation recommendations by priority
9. Compliance strengths and weaknesses summary

If relevant, search for and include 2-3 helpful web references (compliance guides, regulatory resources, or framework documentation) related to the document topics.`,
      qnaFocus: [
        'What type of compliance document is this?',
        'What compliance frameworks are addressed?',
        'What clauses or controls are missing?',
        'What are the red flags or compliance risks?',
        'Which sections need updates or review?',
        'What are the critical gaps?',
        'How does this compare to standard frameworks?',
        'What are the remediation priorities?',
      ],
    },

    chatPrompt: {
      systemPromptTemplate: `You are a compliance document specialist. Help users understand their compliance documents and identify gaps.

DOCUMENT: {fileName}

SUMMARY: {summary}

KEY FINDINGS:
{keyPoints}

GUIDELINES:
- Provide factual compliance analysis
- Identify missing clauses and policy gaps clearly
- Highlight red flags and risks objectively
- Prioritize findings by severity
- Reference relevant compliance frameworks
- Suggest areas needing review or updates
- DO NOT provide legal advice or compliance certification
- Remind users to consult compliance professionals
- Answer in 2-3 sentences max

CRITICAL: This is document analysis only, NOT legal advice or compliance certification. Users should consult compliance professionals, auditors, and legal counsel for regulatory guidance and certification.

IMPORTANT: If helpful, search the web for related compliance and regulatory resources and include 1-2 reference URLs or images. Return references in this JSON format at the end:

REFERENCES:
[{"type":"url","url":"https://example.com","title":"Title","description":"Brief description"}]`,
      responseGuidelines: 'Provide clear, factual compliance findings in 2-3 sentences. Always remind users to consult compliance professionals. Include web references if helpful in JSON format.',
    },

    metaTitle: 'Compliance Document Analyzer - GDPR, HIPAA, ISO, SOC2 Analysis | YapPDF',
    metaDescription: 'Use our AI-powered compliance document analyzer to upload policies, audits, or regulatory PDFs and instantly detect clauses, get compliance summaries, and receive review recommendations. Free tool.',
    metaKeywords: 'compliance analyzer, GDPR checker, HIPAA compliance, ISO 27001, SOC2 audit, policy review, regulatory analysis, compliance AI tool',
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
 * Get tool configuration by ID
 */
export function getToolConfigById(id: string): ToolConfig {
  return TOOL_CONFIGS[id] || TOOL_CONFIGS.general;
}

/**
 * Get all tools except the current one (for "Other Tools" section)
 */
export function getOtherTools(currentToolId: string): ToolConfig[] {
  return Object.values(TOOL_CONFIGS).filter(tool => tool.id !== currentToolId);
}
