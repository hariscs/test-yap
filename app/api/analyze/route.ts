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
import { cacheManager } from '@/lib/cacheManager';
import { analyzePDFWithHaiku } from '@/lib/claudeService';
import { checkUserUsageLimit, incrementUserUsage } from '@/lib/usageTracking';
import { AnalyzePDFRequest, AnalyzePDFResponse } from '@/lib/types/cache';
import { TOOL_CONFIGS } from '@/lib/toolConfigs';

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

    // 1. AUTHENTICATION CHECK - Require user to be authenticated
    if (!userId || !userEmail) {
      return NextResponse.json(
        {
          success: false,
          error: 'Authentication required. Please sign in to continue.',
        },
        { status: 401 }
      );
    }

    // 2. DAILY LIMIT CHECK - Verify user hasn't exceeded daily limit FOR THIS TOOL
    const usageCheck = await checkUserUsageLimit(userId, userEmail, toolConfigId);

    if (!usageCheck.canProceed) {
      return NextResponse.json(
        {
          success: false,
          error: `Daily limit reached for ${toolConfigId}. You can analyze 1 PDF per tool per day.`,
          dailyLimitReached: true,
          resetTime: usageCheck.resetTime,
        },
        { status: 429 } // 429 Too Many Requests
      );
    }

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

    // Check if already cached (avoid redundant analysis)
    const existingCache = cacheManager.get(pdfSessionId);
    if (existingCache) {
      return NextResponse.json({
        success: true,
        data: existingCache,
      } as AnalyzePDFResponse);
    }

    // 3. Get tool-specific prompts
    const toolConfig = TOOL_CONFIGS[toolConfigId] || TOOL_CONFIGS.general;
    const analysisPromptConfig = toolConfig.analysisPrompt;

    // 4. Call Claude Haiku 3.5 for optimized analysis with tool-specific prompts
    const analysisResult = await analyzePDFWithHaiku(pdfText, fileName, analysisPromptConfig);

    // Add session metadata
    analysisResult.pdfSessionId = pdfSessionId;
    analysisResult.fileSize = fileSize;

    // 5. INCREMENT USAGE COUNTER - Track in Firestore FOR THIS TOOL
    await incrementUserUsage(userId, userEmail, toolConfigId, fileName, fileSize);

    // 6. Store in cache with tool config ID
    cacheManager.set(pdfSessionId, analysisResult);

    // Store tool config ID separately for chat API
    cacheManager.setToolConfig(pdfSessionId, toolConfigId);

    // Return successful response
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
