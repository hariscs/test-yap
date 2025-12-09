import { NextRequest, NextResponse } from 'next/server';
import { enhancePromptWithGroq } from '@/lib/groqService';

// Edge runtime for Cloudflare Pages
export const runtime = 'edge';

/**
 * POST /api/enhance-prompt
 * Enhances a user's prompt using Groq's free API
 */
export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Invalid prompt provided' },
        { status: 400 }
      );
    }

    if (prompt.trim().length === 0) {
      return NextResponse.json(
        { error: 'Prompt cannot be empty' },
        { status: 400 }
      );
    }

    // Enhance the prompt using Groq
    const enhancedPrompt = await enhancePromptWithGroq(prompt);

    return NextResponse.json({
      success: true,
      enhancedPrompt,
    });
  } catch (error) {
    console.error('Error in enhance-prompt API:', error);
    return NextResponse.json(
      {
        error: 'Failed to enhance prompt',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
