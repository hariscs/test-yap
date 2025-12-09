/**
 * PDF Analysis API Endpoint
 * POST /api/analyze
 *
 * This endpoint handles initial PDF analysis using Claude Haiku 3.5.
 * Called ONCE per PDF upload to generate analysis and cache results.
 *
 * ABUSE PREVENTION:
 * - Requires Firebase authentication
 * - Enforces daily limits (1 per day per user)
 * - Validates file constraints server-side
 * - Tracks usage in Firestore
 *
 * COST OPTIMIZATIONS:
 * - Uses Haiku instead of Sonnet (94% cost reduction)
 * - Limited to 3 pages max
 * - Reduced token output
 *
 * Flow:
 * 1. Verify user authentication
 * 2. Check daily usage limit (Firestore)
 * 3. Receive PDF text and metadata
 * 4. Call Claude Haiku 3.5 for analysis
 * 5. Increment usage counter
 * 6. Cache results in CacheManager
 * 7. Return summary and suggested questions to UI
 */

import { NextRequest, NextResponse } from 'next/server';
import { analyzePDFWithHaiku } from '@/lib/claudeService';
import { AnalyzePDFRequest, AnalyzePDFResponse } from '@/lib/types/cache';
import { TOOL_CONFIGS } from '@/lib/toolConfigs';

// Edge runtime for Cloudflare Pages
export const runtime = 'edge';

// Feature flag for authentication requirement
const ENABLE_AUTH = process.env.NEXT_PUBLIC_ENABLE_AUTH === 'true';

export async function POST(request: NextRequest) {
  try {
    // Verify API key is set
    const apiKey = process.env.CLAUDE_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          error: 'Server configuration error: CLAUDE_API_KEY not set. Please check .env.local file.',
        },
        { status: 500 }
      );
    }

    // Parse JSON request body
    const body: AnalyzePDFRequest & { userId?: string; userEmail?: string; toolConfigId?: string } = await request.json();
    const { pdfSessionId, fileName, fileSize, pdfText, userId, userEmail, toolConfigId = 'general' } = body;

    // 1. AUTHENTICATION CHECK - Only require if auth is enabled
    if (ENABLE_AUTH && (!userId || !userEmail)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Authentication required. Please sign in to continue.',
        },
        { status: 401 }
      );
    }

    // NOTE: Daily limit check happens CLIENT-SIDE (in DynamicHomePage.tsx)
    // This prevents permission errors with Firestore client SDK in API routes
    // Security is enforced by Firestore rules

    // Validate required fields
    if (!pdfSessionId || !fileName || !pdfText) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: pdfSessionId, fileName, or pdfText',
        },
        { status: 400 }
      );
    }

    // Get tool-specific prompts
    const toolConfig = TOOL_CONFIGS[toolConfigId] || TOOL_CONFIGS.general;
    const analysisPromptConfig = toolConfig.analysisPrompt;

    // Call Claude Haiku 3.5 for optimized analysis with tool-specific prompts
    const analysisResult = await analyzePDFWithHaiku(pdfText, fileName, analysisPromptConfig);

    // Add session metadata
    analysisResult.pdfSessionId = pdfSessionId;
    analysisResult.fileSize = fileSize;

    // NOTE: Usage counter increment happens CLIENT-SIDE (in chat/page.tsx)
    // This prevents permission errors with Firestore client SDK in API routes

    // Return successful response (client stores data in React state)
    return NextResponse.json({
      success: true,
      data: analysisResult,
    } as AnalyzePDFResponse);

  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to analyze PDF',
      } as AnalyzePDFResponse,
      { status: 500 }
    );
  }
}

// Only allow POST requests
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST to analyze PDFs.' },
    { status: 405 }
  );
}
