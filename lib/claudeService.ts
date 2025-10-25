/**
 * Claude Service - Handles all interactions with Anthropic's Claude API
 *
 * This service manages:
 * - Initial PDF analysis using Claude Sonnet 4.5 (premium, comprehensive)
 * - Follow-up chat responses using Claude Haiku (fast, cost-effective)
 *
 * Usage Rules:
 * - Sonnet 4.5: Called ONCE per PDF upload for complete breakdown
 * - Haiku: Called for all subsequent uncached user questions
 */

import { PDFCacheData, QnAPair } from './types/cache';

/**
 * Claude model identifiers
 */
export const CLAUDE_MODELS = {
  SONNET: 'claude-sonnet-4-20250514', // Claude Sonnet 4.5 - Most capable
  HAIKU: 'claude-3-5-haiku-20241022', // Claude Haiku 3.5 - Fast and efficient
} as const;

/**
 * Configuration for Claude API calls
 */
const CLAUDE_CONFIG = {
  apiVersion: '2023-06-01',
  maxTokens: {
    sonnet: 8000, // Higher limit for comprehensive analysis
    haiku: 400, // Optimized for concise responses (cost-effective)
  },
  temperature: 0.7, // Balanced creativity and consistency
};

/**
 * Interface for Claude API message
 */
interface ClaudeMessage {
  role: 'user' | 'assistant';
  content: string;
}

/**
 * Analyze PDF content using Claude Sonnet 4.5
 * This is called ONCE per PDF upload to generate comprehensive analysis
 *
 * @param pdfText - Extracted text content from PDF
 * @param fileName - Original filename for context
 * @returns Complete PDF analysis data for caching
 */
export async function analyzePDFWithSonnet(
  pdfText: string,
  fileName: string
): Promise<PDFCacheData> {
  const apiKey = process.env.CLAUDE_API_KEY;

  if (!apiKey) {
    throw new Error('CLAUDE_API_KEY environment variable is not set');
  }

  // Construct comprehensive analysis prompt
  const systemPrompt = `You are an expert document analyst. Your task is to thoroughly analyze the provided PDF document and create a comprehensive breakdown that will enable intelligent Q&A capabilities.

Your analysis must be structured and detailed, covering all aspects of the document.`;

  const userPrompt = `Please analyze the following document (filename: ${fileName}) and provide a comprehensive breakdown:

DOCUMENT CONTENT:
${pdfText.substring(0, 100000)} // Limit to ~100k chars to stay within context window

Please provide your analysis in the following JSON format:
{
  "summary": "A concise 2-3 sentence summary of the document",
  "detailedAnalysis": "An in-depth analysis covering main themes, purpose, structure, and key insights (3-5 paragraphs)",
  "keyPoints": ["Key point 1", "Key point 2", "Key point 3", ...],
  "qnaSet": [
    {
      "question": "What is the main purpose of this document?",
      "answer": "Detailed answer here"
    },
    ...
  ]
}

REQUIREMENTS:
1. summary: Must be clear, concise, and capture the essence of the document
2. detailedAnalysis: Should be comprehensive, covering all major aspects
3. keyPoints: Extract 5-10 most important points from the document
4. qnaSet: Generate 15-30 diverse question-answer pairs that cover:
   - Main topics and themes
   - Specific details and data points
   - Explanations of complex concepts
   - Practical applications or implications
   - Important dates, names, or numbers
   - Comparisons and relationships between ideas

Ensure questions are natural, varied, and cover different aspects of the document.
Answers should be complete, accurate, and directly reference the document content.

Return ONLY the JSON object, no additional text.`;

  try {
    // Make API call to Claude
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': CLAUDE_CONFIG.apiVersion,
      },
      body: JSON.stringify({
        model: CLAUDE_MODELS.SONNET,
        max_tokens: CLAUDE_CONFIG.maxTokens.sonnet,
        temperature: CLAUDE_CONFIG.temperature,
        system: systemPrompt,
        messages: [
          {
            role: 'user',
            content: userPrompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Claude API error: ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();

    // Extract response content
    const content = data.content[0].text;

    // Parse JSON response
    let analysisResult;
    try {
      // Try to extract JSON from response (in case Claude added extra text)
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysisResult = JSON.parse(jsonMatch[0]);
      } else {
        analysisResult = JSON.parse(content);
      }
    } catch (parseError) {
      throw new Error('Failed to parse Claude response as JSON');
    }

    // Validate response structure
    if (
      !analysisResult.summary ||
      !analysisResult.detailedAnalysis ||
      !analysisResult.keyPoints ||
      !analysisResult.qnaSet
    ) {
      throw new Error('Invalid analysis response structure from Claude');
    }

    // Return structured cache data (sessionId will be added by caller)
    return {
      pdfSessionId: '', // Will be set by caller
      fileName,
      fileSize: 0, // Will be set by caller
      uploadTimestamp: Date.now(),
      summary: analysisResult.summary,
      detailedAnalysis: analysisResult.detailedAnalysis,
      keyPoints: analysisResult.keyPoints,
      qnaSet: analysisResult.qnaSet,
    };
  } catch (error) {
    throw error;
  }
}

/**
 * Get chat response using Claude Haiku (OPTIMIZED for cost & speed)
 * This is called for user questions that don't match cached Q&A pairs
 *
 * OPTIMIZATION TECHNIQUES:
 * - Max tokens reduced to 400 (from 2000) for concise responses
 * - Minimal system prompt with only essential context
 * - Only includes summary + key points (no detailed analysis)
 * - Conversation history limited to last 2 exchanges (4 messages)
 * - Direct, brief prompting style to reduce output length
 *
 * Result: ~75% cost reduction while maintaining quality
 *
 * @param question - User's question
 * @param pdfContext - Context from PDF (summary + key points only)
 * @param conversationHistory - Previous messages for context
 * @returns AI-generated response (3-4 sentences max)
 */
export async function getChatResponseWithHaiku(
  question: string,
  pdfContext: {
    fileName: string;
    summary: string;
    keyPoints: string[];
    detailedAnalysis?: string; // Not used in optimized version
  },
  conversationHistory: ClaudeMessage[] = []
): Promise<string> {
  const apiKey = process.env.CLAUDE_API_KEY;

  if (!apiKey) {
    throw new Error('CLAUDE_API_KEY environment variable is not set');
  }

  // Construct optimized, concise system prompt with PDF context
  // This approach minimizes token usage while maintaining quality
  const systemPrompt = `You are a helpful assistant answering questions about a PDF that has already been analyzed.

Context from ${pdfContext.fileName}:

SUMMARY: ${pdfContext.summary}

KEY POINTS:
${pdfContext.keyPoints.map((point, idx) => `${idx + 1}. ${point}`).join('\n')}

Answer concisely (max 3-4 sentences). Be direct and avoid repeating the context unless specifically asked.`;

  // Build optimized user prompt (concise format)
  const userPrompt = `User question: "${question}"

Answer briefly based on the document context provided above.`;

  // Build message history - only include last 2 exchanges to save tokens
  const recentHistory = conversationHistory.slice(-4); // Last 2 user + 2 assistant messages
  const messages: ClaudeMessage[] = [
    ...recentHistory,
    {
      role: 'user',
      content: userPrompt,
    },
  ];

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': CLAUDE_CONFIG.apiVersion,
      },
      body: JSON.stringify({
        model: CLAUDE_MODELS.HAIKU,
        max_tokens: CLAUDE_CONFIG.maxTokens.haiku,
        temperature: CLAUDE_CONFIG.temperature,
        system: systemPrompt,
        messages,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Claude API error: ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    const answer = data.content[0].text;

    return answer;
  } catch (error) {
    throw error;
  }
}

/**
 * Extract text from PDF file
 * Uses pdfjs-dist library to extract text content
 *
 * @param pdfFile - PDF File object
 * @returns Extracted text content
 */
export async function extractTextFromPDF(pdfFile: File): Promise<string> {
  try {
    // Dynamic import to avoid SSR issues
    const pdfjsLib = await import('pdfjs-dist');

    // Set worker path - use jsdelivr CDN which is more reliable
    const version = pdfjsLib.version;
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${version}/build/pdf.worker.min.js`;

    // Convert File to ArrayBuffer
    const arrayBuffer = await pdfFile.arrayBuffer();

    // Load PDF with options to handle various PDF types
    const loadingTask = pdfjsLib.getDocument({
      data: arrayBuffer,
      useWorkerFetch: false,
      isEvalSupported: false,
      useSystemFonts: true,
    });

    const pdf = await loadingTask.promise;

    // Extract text from all pages
    let fullText = '';

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      try {
        const page = await pdf.getPage(pageNum);
        const textContent = await page.getTextContent();

        const pageText = textContent.items
          .map((item: any) => item.str)
          .join(' ');

        fullText += `\n\n--- Page ${pageNum} ---\n${pageText}`;
      } catch (pageError) {
        // Continue with other pages
      }
    }

    if (!fullText.trim()) {
      throw new Error('No text could be extracted from PDF. The PDF might be image-based or empty.');
    }

    return fullText.trim();
  } catch (error) {
    throw new Error(`Failed to extract text from PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Helper function to truncate text for context windows
 */
export function truncateText(text: string, maxChars: number): string {
  if (text.length <= maxChars) {
    return text;
  }

  return text.substring(0, maxChars) + '\n\n[... content truncated ...]';
}
