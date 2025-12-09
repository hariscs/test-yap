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
import { getChatResponseWithHaiku } from '@/lib/claudeService';
import { ChatResponse } from '@/lib/types/cache';
import { TOOL_CONFIGS } from '@/lib/toolConfigs';
import { validateQuery } from '@/lib/utils/queryValidator';

// Edge runtime for Cloudflare Pages
export const runtime = 'edge';

// Extended request type that includes PDF context from client
interface ChatRequestWithContext {
  message: string;
  conversationHistory?: Array<{ role: 'user' | 'assistant'; content: string }>;
  pdfContext: {
    summary: string;
    keyPoints: string[];
    fileName: string;
    toolConfigId: string;
  };
}

export async function POST(request: NextRequest) {
  try {
    // Parse request body - now includes pdfContext from client
    const body: ChatRequestWithContext = await request.json();
    const { message, conversationHistory = [], pdfContext } = body;

    // Validate required fields
    if (!message || !pdfContext) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: message or pdfContext',
        } as ChatResponse,
        { status: 400 }
      );
    }

    // Step 1: Validate query is PDF-related
    const validation = validateQuery(message);

    if (!validation.isValid) {
      return NextResponse.json({
        success: true,
        response: validation.response || 'Please ask a question about your uploaded PDF.',
        isFromCache: false,
        validationRejected: true,
      } as ChatResponse & { validationRejected?: boolean });
    }

    // Step 2: Get tool-specific chat prompts
    const toolConfigId = pdfContext.toolConfigId || 'general';
    const toolConfig = TOOL_CONFIGS[toolConfigId] || TOOL_CONFIGS.general;
    const chatPromptConfig = toolConfig.chatPrompt;

    // Step 3: Call Claude Haiku with context from client
    const haikuResponse = await getChatResponseWithHaiku(
      message,
      {
        fileName: pdfContext.fileName,
        summary: pdfContext.summary,
        keyPoints: pdfContext.keyPoints,
      },
      conversationHistory,
      chatPromptConfig
    );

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
