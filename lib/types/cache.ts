/**
 * TypeScript interfaces for PDF caching and chat intelligence system
 */

/**
 * Represents a single question-answer pair generated from PDF analysis
 */
export interface QnAPair {
  question: string;
  answer: string;
  relevance?: number; // Optional relevance score (0-1) for ranking
  references?: Array<{
    type: 'url' | 'image' | 'page';
    url: string;
    title: string;
    description?: string;
  }>;
}

/**
 * Complete cache data structure for a PDF session
 */
export interface PDFCacheData {
  pdfSessionId: string; // Unique identifier for this PDF session
  fileName: string; // Original PDF filename
  fileSize: number; // File size in bytes
  uploadTimestamp: number; // Unix timestamp of upload

  // Claude Sonnet 4.5 analysis results
  summary: string; // Short summary of the document
  detailedAnalysis: string; // In-depth analysis of the content
  keyPoints: string[]; // Array of key points extracted
  qnaSet: QnAPair[]; // Pre-generated Q&A pairs for instant responses

  // Optional metadata
  pageCount?: number;
  documentType?: string; // e.g., "contract", "research paper", "invoice"
  references?: Array<{
    type: 'url' | 'image' | 'page';
    url: string;
    title: string;
    description?: string;
  }>;
}

/**
 * Request body for initial PDF analysis (Claude Sonnet 4.5)
 */
export interface AnalyzePDFRequest {
  pdfSessionId: string;
  fileName: string;
  fileSize: number;
  pdfText: string; // Extracted text from PDF
}

/**
 * Response from initial PDF analysis
 */
export interface AnalyzePDFResponse {
  success: boolean;
  data?: PDFCacheData;
  error?: string;
}

/**
 * Request body for chat message (uses cache or calls Haiku)
 */
export interface ChatRequest {
  pdfSessionId: string;
  message: string;
  conversationHistory?: Array<{ role: 'user' | 'assistant'; content: string }>;
}

/**
 * Response from chat endpoint
 */
export interface ChatResponse {
  success: boolean;
  response: string;
  isFromCache: boolean; // Indicates if response came from cached Q&A
  matchedQuestion?: string; // If from cache, shows which question was matched
  error?: string;
  references?: Array<{
    type: 'url' | 'image' | 'page';
    url: string;
    title: string;
    description?: string;
  }>;
}

/**
 * Suggested question structure for UI
 */
export interface SuggestedQuestion {
  id: string;
  question: string;
  matchScore?: number; // How well it matches user's partial input
}
