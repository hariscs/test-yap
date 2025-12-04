/**
 * Question Suggestions API Endpoint
 * POST /api/suggestions
 *
 * This endpoint provides smart question suggestions based on user input.
 * Uses cached Q&A pairs to suggest relevant questions.
 *
 * Flow:
 * 1. Receive partial user input
 * 2. Search cache for matching questions
 * 3. Return top suggestions
 */

import { NextRequest, NextResponse } from 'next/server';
import { cacheManager } from '@/lib/cacheManager';

// NOTE: Using Node.js runtime (not edge) to share in-memory cache with other API routes
// Edge runtime creates separate instances that don't share memory
export const runtime = 'nodejs';

interface SuggestionsRequest {
  pdfSessionId: string;
  partialInput?: string;
  limit?: number;
}

interface SuggestionsResponse {
  success: boolean;
  suggestions: Array<{ question: string; answer: string }>;
  error?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: SuggestionsRequest = await request.json();

    const { pdfSessionId, partialInput = '', limit = 5 } = body;

    if (!pdfSessionId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing pdfSessionId',
          suggestions: [],
        } as SuggestionsResponse,
        { status: 400 }
      );
    }

    // Get suggestions from cache
    const suggestions = cacheManager.getSuggestedQuestions(
      pdfSessionId,
      partialInput,
      limit
    );

    return NextResponse.json({
      success: true,
      suggestions,
    } as SuggestionsResponse);

  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to get suggestions',
        suggestions: [],
      } as SuggestionsResponse,
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST to get suggestions.' },
    { status: 405 }
  );
}
