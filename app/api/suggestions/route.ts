/**
 * Question Suggestions API Endpoint
 * POST /api/suggestions
 *
 * NOTE: This endpoint is deprecated. Suggestions are now handled client-side.
 * The client stores Q&A pairs in React state after /api/analyze returns.
 */

import { NextRequest, NextResponse } from 'next/server';

// Edge runtime for Cloudflare Pages
export const runtime = 'edge';

export async function POST(request: NextRequest) {
  // Suggestions are now handled client-side
  // This endpoint returns empty for backwards compatibility
  return NextResponse.json({
    success: true,
    suggestions: [],
  });
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST to get suggestions.' },
    { status: 405 }
  );
}
