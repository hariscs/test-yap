/**
 * Groq Service - Handles prompt enhancement using free Groq API
 *
 * Uses Llama 3 model to intelligently refine and improve user prompts
 * This is completely free with generous rate limits
 */

/**
 * Groq model identifiers
 * Updated to use current models (as of Nov 2024)
 */
export const GROQ_MODELS = {
  LLAMA_3_1_8B: 'llama-3.1-8b-instant', // Fast and efficient for text refinement
  LLAMA_3_3_70B: 'llama-3.3-70b-versatile', // More powerful but slower
} as const;

/**
 * Configuration for Groq API calls
 */
const GROQ_CONFIG = {
  maxTokens: 500, // Enough for enhanced prompts
  temperature: 0.7, // Balanced creativity
};

/**
 * Enhance a user's prompt using Groq's Llama 3 model
 * This actually refines and improves the user's input instead of just wrapping it
 *
 * @param userPrompt - The user's original prompt (can be rough/unclear)
 * @returns Enhanced, refined prompt that's clearer and more effective
 */
export async function enhancePromptWithGroq(userPrompt: string): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error('GROQ_API_KEY environment variable is not set');
  }

  const systemPrompt = `You are a prompt refinement expert. Your job is to take rough, unclear, or poorly-written prompts and transform them into clear, specific, and effective prompts.

Guidelines for enhancement:
1. Fix grammar and spelling errors
2. Make vague requests more specific
3. Add relevant context where needed
4. Clarify ambiguous language
5. Structure the prompt logically
6. Keep the user's original intent
7. Make it actionable and clear

Return ONLY the enhanced prompt, nothing else. Do not add explanations or meta-commentary.`;

  const userMessage = `Enhance this prompt for querying a PDF document:

"${userPrompt}"

Enhanced prompt:`;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: GROQ_MODELS.LLAMA_3_1_8B,
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: userMessage,
          },
        ],
        max_tokens: GROQ_CONFIG.maxTokens,
        temperature: GROQ_CONFIG.temperature,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Groq API error: ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    const enhancedPrompt = data.choices[0].message.content.trim();

    // Remove any quotes that might wrap the response
    return enhancedPrompt.replace(/^["']|["']$/g, '');
  } catch (error) {
    console.error('Error enhancing prompt with Groq:', error);
    throw error;
  }
}
