/**
 * Chat API Endpoint
 * POST /api/chatpdf
 *
 * This endpoint handles chat interactions with the PDF.
 * It uses intelligent caching to provide instant responses when possible.
 *
 * Flow:
 * 1. Receive user question and session ID
 * 2. Validate that question is related to the PDF (queryValidator)
 * 3. Check cache for matching Q&A pair
 * 4. If match found → return cached answer instantly
 * 5. If no match → call Claude Haiku for new response
 * 6. Return response with metadata
 */

import { NextRequest, NextResponse } from 'next/server';
import { cacheManager } from '@/lib/cacheManager';
import { getChatResponseWithHaiku } from '@/lib/claudeService';
import { ChatRequest, ChatResponse } from '@/lib/types/cache';
import { TOOL_CONFIGS } from '@/lib/toolConfigs';
import { validateQuery } from '@/lib/utils/queryValidator';

// NOTE: Using Node.js runtime (not edge) to share in-memory cache with /api/analyze
// Edge runtime creates separate instances that don't share memory
export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body: ChatRequest = await request.json();

    const { pdfSessionId, message, conversationHistory = [] } = body;

    // Validate required fields
    if (!pdfSessionId || !message) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: pdfSessionId or message',
        } as ChatResponse,
        { status: 400 }
      );
    }

    // Step 1: Validate query is PDF-related (BEFORE cache lookup or Claude call)
    const validation = validateQuery(message);

    if (!validation.isValid) {
      // Return canned response immediately - no cache lookup, no Claude call
      return NextResponse.json({
        success: true,
        response: validation.response || 'Please ask a question about your uploaded PDF.',
        isFromCache: false,
        validationRejected: true,
      } as ChatResponse & { validationRejected?: boolean });
    }

    // Step 2: Try to find matching Q&A in cache
    const matchedQnA = cacheManager.findMatchingQnA(pdfSessionId, message, 0.75);

    if (matchedQnA) {
      // Found a match in cache - return instantly!
      // Note: References are only shown in initial analysis, not in chat responses
      return NextResponse.json({
        success: true,
        response: matchedQnA.answer,
        isFromCache: true,
        matchedQuestion: matchedQnA.question,
      } as ChatResponse);
    }

    // Step 3: No cache match - call Claude Haiku for new response
    // Get cached PDF data for context
    const cacheData = cacheManager.get(pdfSessionId);

    if (!cacheData) {
      return NextResponse.json(
        {
          success: false,
          error: 'PDF session not found. Please upload and analyze PDF first.',
        } as ChatResponse,
        { status: 404 }
      );
    }

    // Get tool-specific chat prompts
    const toolConfigId = cacheManager.getToolConfig(pdfSessionId);
    const toolConfig = TOOL_CONFIGS[toolConfigId] || TOOL_CONFIGS.general;
    const chatPromptConfig = toolConfig.chatPrompt;

    // Prepare context for Haiku (optimized - no detailedAnalysis to save tokens)
    const pdfContext = {
      fileName: cacheData.fileName,
      summary: cacheData.summary,
      keyPoints: cacheData.keyPoints,
      // Note: detailedAnalysis is intentionally omitted to reduce token usage
      // Summary + keyPoints provide sufficient context for most questions
    };

    // Call Claude Haiku for response with tool-specific prompts
    const haikuResponse = await getChatResponseWithHaiku(
      message,
      pdfContext,
      conversationHistory,
      chatPromptConfig
    );

    // Return response without references (references only shown in initial analysis)
    return NextResponse.json({
      success: true,
      response: haikuResponse,
      isFromCache: false,
    } as ChatResponse);

  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to process chat message',
        response: 'Sorry, I encountered an error processing your question. Please try again.',
        isFromCache: false,
      } as ChatResponse,
      { status: 500 }
    );
  }
}

// Only allow POST requests
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST to chat with PDFs.' },
    { status: 405 }
  );
}
