/**
 * Claude Service - Handles all interactions with Anthropic's Claude API
 *
 * This service manages:
 * - PDF analysis using Claude Haiku 3.5 ONLY (cost-effective)
 * - Chat responses using Claude Haiku 3.5 (fast and efficient)
 *
 * Cost Optimization Strategy:
 * - Uses ONLY Haiku model for all operations
 * - Reduced max tokens to minimize costs
 * - Smaller input limits (2MB files, 3 pages max)
 * - Aggressive caching to reduce API calls
 *
 * Dummy Mode:
 * - Set NEXT_PUBLIC_DUMMY_MODE=true to use dummy responses for testing
 * - No API calls or costs incurred in dummy mode
 */

import { PDFCacheData, QnAPair } from './types/cache';
import { generateDummyAnalysis, generateDummyChatResponse, simulateApiDelay, isDummyModeEnabled } from './dummyData';

/**
 * Claude model identifiers
 * Using ONLY Haiku for cost optimization
 */
export const CLAUDE_MODELS = {
  HAIKU: 'claude-3-5-haiku-20241022', // Claude Haiku 3.5 - Fast and efficient
} as const;

/**
 * Configuration for Claude API calls
 * Optimized for cost-effectiveness
 */
const CLAUDE_CONFIG = {
  apiVersion: '2023-06-01',
  maxTokens: {
    analysis: 2000, // Enough for complete JSON with summary + 8-12 Q&As
    chat: 300, // Concise chat responses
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
 * Interface for custom analysis prompts (tool-specific)
 */
export interface AnalysisPromptConfig {
  systemPrompt: string;
  analysisInstructions: string;
  qnaFocus?: string[];
}

/**
 * Analyze PDF content using Claude Haiku 3.5 with custom prompts
 * This is called ONCE per PDF upload to generate analysis
 *
 * COST OPTIMIZATIONS:
 * - Uses Haiku instead of Sonnet (94% cost reduction)
 * - Reduced max tokens from 8000 to 2000
 * - Limited input to ~30k chars (3 pages worth)
 * - Generates 8-12 Q&A pairs instead of 15-30
 *
 * @param pdfText - Extracted text content from PDF (limited to 3 pages)
 * @param fileName - Original filename for context
 * @param promptConfig - Optional custom prompts for specialized tools
 * @returns Complete PDF analysis data for caching
 */
export async function analyzePDFWithHaiku(
  pdfText: string,
  fileName: string,
  promptConfig?: AnalysisPromptConfig
): Promise<PDFCacheData> {
  // DUMMY MODE: Return dummy data without calling API
  if (isDummyModeEnabled()) {
    console.log('🎭 DUMMY MODE: Using dummy analysis data instead of calling Claude API');
    await simulateApiDelay(1200, 2000); // Simulate realistic API delay
    return generateDummyAnalysis(fileName, pdfText.length);
  }

  const apiKey = process.env.CLAUDE_API_KEY;

  if (!apiKey) {
    throw new Error('CLAUDE_API_KEY environment variable is not set');
  }

  // Use custom system prompt or default
  const systemPrompt = promptConfig?.systemPrompt ||
    `You are an expert document analyst. Analyze the PDF concisely and create a structured breakdown for Q&A.`;

  // Build custom analysis instructions or use default
  const analysisInstructions = promptConfig?.analysisInstructions ||
    `Analyze this document and provide a structured breakdown covering main themes and key insights.`;

  // Build Q&A focus areas
  const qnaFocusText = promptConfig?.qnaFocus
    ? promptConfig.qnaFocus.map(focus => `   - ${focus}`).join('\n')
    : `   - Main topics
   - Key details
   - Important concepts
   - Practical insights`;

  const userPrompt = `Analyze this document (${fileName}) and provide a structured breakdown:

DOCUMENT CONTENT:
${pdfText.substring(0, 30000)} // Limit to ~30k chars (3 pages) for cost optimization

${analysisInstructions}

Return your analysis in this JSON format:
{
  "summary": "2-3 sentence summary",
  "detailedAnalysis": "2-3 paragraph analysis covering main themes and key insights",
  "keyPoints": ["5-8 key points"],
  "qnaSet": [
    {
      "question": "Sample question?",
      "answer": "Concise answer"
    }
  ],
  "references": [
    {
      "type": "page",
      "title": "Section or content title",
      "description": "Brief description of what this reference covers",
      "location": "Page 1" or "Section: Introduction"
    }
  ]
}

REQUIREMENTS:
1. summary: Clear and concise
2. detailedAnalysis: 2-3 focused paragraphs
3. keyPoints: 5-8 most important points
4. qnaSet: Generate 8-12 diverse question-answer pairs covering:
${qnaFocusText}
5. references:  Include 2–4 helpful online resources related to the document’s topic for deeper understanding.

Keep answers concise (2-3 sentences each).
Return ONLY the JSON object.`;

  try {
    // Make API call to Claude Haiku
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': CLAUDE_CONFIG.apiVersion,
      },
      body: JSON.stringify({
        model: CLAUDE_MODELS.HAIKU,
        max_tokens: CLAUDE_CONFIG.maxTokens.analysis,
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
        let jsonString = jsonMatch[0];

        // Try to fix common JSON issues
        // If JSON is truncated mid-string, try to close it
        if (!jsonString.endsWith('}')) {
          // Count open braces
          const openBraces = (jsonString.match(/\{/g) || []).length;
          const closeBraces = (jsonString.match(/\}/g) || []).length;

          // Add missing closing braces
          if (openBraces > closeBraces) {
            // Close any open strings first
            if ((jsonString.match(/"/g) || []).length % 2 !== 0) {
              jsonString += '"';
            }
            // Close any open arrays
            const openBrackets = (jsonString.match(/\[/g) || []).length;
            const closeBrackets = (jsonString.match(/\]/g) || []).length;
            if (openBrackets > closeBrackets) {
              jsonString += ']'.repeat(openBrackets - closeBrackets);
            }
            // Close any open objects
            jsonString += '}'.repeat(openBraces - closeBraces);
          }
        }

        analysisResult = JSON.parse(jsonString);
      } else {
        analysisResult = JSON.parse(content);
      }
    } catch (parseError) {
      console.error('Failed to parse Claude response. Raw content:', content);
      console.error('Parse error:', parseError);
      throw new Error(`Failed to parse Claude response as JSON. The response may be incomplete or malformed. Please try again.`);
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

    // Transform references to match expected format
    // Keep external URLs as-is, only convert page references to anchors
    const references = (analysisResult.references || []).map((ref: any) => {
      // If it's a URL type with a valid external URL, preserve it
      if (ref.type === 'url' && ref.url && (ref.url.startsWith('http://') || ref.url.startsWith('https://'))) {
        return {
          type: 'url' as const,
          url: ref.url,
          title: ref.title || 'External Resource',
          description: ref.description || 'Learn more about this topic',
        };
      }
      // If it's an image type with a valid URL, preserve it
      if (ref.type === 'image' && ref.url && (ref.url.startsWith('http://') || ref.url.startsWith('https://'))) {
        return {
          type: 'image' as const,
          url: ref.url,
          title: ref.title || 'Related Image',
          description: ref.description || 'Visual reference',
        };
      }
      // For page references or invalid URLs, create anchor links
      return {
        type: 'page' as const,
        url: `#${ref.location?.replace(/\s+/g, '-').toLowerCase() || 'document'}`,
        title: ref.title || 'Document Reference',
        description: ref.description || ref.location || 'See document for details',
      };
    });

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
      references,
    };
  } catch (error) {
    throw error;
  }
}

/**
 * Interface for custom chat prompts (tool-specific)
 */
export interface ChatPromptConfig {
  systemPromptTemplate: string; // Template with placeholders for context
  responseGuidelines?: string;
}

/**
 * Get chat response using Claude Haiku (OPTIMIZED for cost & speed)
 * This is called for user questions that don't match cached Q&A pairs
 *
 * OPTIMIZATION TECHNIQUES:
 * - Max tokens reduced to 300 (from 400) for concise responses
 * - Minimal system prompt with only essential context
 * - Only includes summary + key points (no detailed analysis)
 * - Conversation history limited to last 2 exchanges (4 messages)
 * - Direct, brief prompting style to reduce output length
 *
 * Result: Maximum cost reduction while maintaining quality
 *
 * @param question - User's question
 * @param pdfContext - Context from PDF (summary + key points only)
 * @param conversationHistory - Previous messages for context
 * @param chatPromptConfig - Optional custom chat prompts for specialized tools
 * @returns AI-generated response (2-3 sentences max)
 */
export async function getChatResponseWithHaiku(
  question: string,
  pdfContext: {
    fileName: string;
    summary: string;
    keyPoints: string[];
    detailedAnalysis?: string; // Not used in optimized version
  },
  conversationHistory: ClaudeMessage[] = [],
  chatPromptConfig?: ChatPromptConfig
): Promise<string> {
  // DUMMY MODE: Return dummy response without calling API
  if (isDummyModeEnabled()) {
    console.log('🎭 DUMMY MODE: Using dummy chat response instead of calling Claude API');
    await simulateApiDelay(600, 1200); // Simulate realistic API delay
    return generateDummyChatResponse(question);
  }

  const apiKey = process.env.CLAUDE_API_KEY;

  if (!apiKey) {
    throw new Error('CLAUDE_API_KEY environment variable is not set');
  }

  // Build key points text
  const keyPointsText = pdfContext.keyPoints.slice(0, 5).map((point, idx) => `${idx + 1}. ${point}`).join('\n');

  // Use custom system prompt or default
  const systemPrompt = chatPromptConfig?.systemPromptTemplate
    ? chatPromptConfig.systemPromptTemplate
      .replace('{fileName}', pdfContext.fileName)
      .replace('{summary}', pdfContext.summary)
      .replace('{keyPoints}', keyPointsText)
    : `Answer questions about this PDF concisely.

${pdfContext.fileName}:

SUMMARY: ${pdfContext.summary}

KEY POINTS:
${keyPointsText}

${chatPromptConfig?.responseGuidelines || 'Answer in 2-3 sentences max. Be direct.'}`;

  // Build optimized user prompt (concise format)
  const userPrompt = `Q: "${question}"`;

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
        max_tokens: CLAUDE_CONFIG.maxTokens.chat,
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

    // Set worker path - use unpkg CDN which is more reliable
    const version = pdfjsLib.version;
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${version}/build/pdf.worker.min.mjs`;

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
