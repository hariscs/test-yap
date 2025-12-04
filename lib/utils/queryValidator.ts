/**
 * Query Validator
 *
 * Validates user questions to ensure they are related to the currently uploaded PDF.
 * Rejects greetings, small talk, personal questions, system queries, and unrelated topics.
 *
 * This runs BEFORE any Claude API call or cache lookup to save costs and improve UX.
 */

export interface QueryValidationResult {
  isValid: boolean;
  reason?: string;
  response?: string;
}

/**
 * Predefined rejection messages for invalid queries
 * One is randomly selected when a query is rejected
 */
const REJECTION_MESSAGES = [
  `Sorry, unable to process your request. I would need more context. And it should be related to the PDF you uploaded.

**You get the best results with properly formatted and good prompts.** Want to use the built-in Prompt Enhancer? [Click here](#enhance-prompt)

Here are some tips for effective questions:
- Reference the document directly (e.g., "What does the document say about...")
- Ask about specific sections, pages, or topics in the PDF
- Select text from the PDF and ask questions about that selection
- Request summaries, explanations, or analysis of the content
- Ask for clarification on any part of the uploaded document`,

  `I can only help with questions about your uploaded PDF.

**Tip:** Get better AI responses with well-crafted prompts! Try our [Prompt Enhancer](#enhance-prompt) to improve your questions.

To get the best results:
- Ask specific questions about the document's content
- Reference sections, clauses, or topics from the PDF
- Use the text selection feature to ask about specific passages
- Request analysis or explanation of document concepts
- Focus on what's actually written in your PDF`,

  `Please ask a question related to your uploaded PDF document.

**Pro tip:** Use properly formatted prompts for better results. [Open Prompt Enhancer](#enhance-prompt)

Effective question examples:
- "What is the main topic discussed in this document?"
- "Explain the section about [specific topic]"
- "Summarize page [number] or chapter [name]"
- Select text and click "Ask YAP AI" for targeted questions
- "What does the document say about [specific subject]?"`,
] as const;

/**
 * Invalid query patterns organized by category
 */
const INVALID_PATTERNS = {
  // Greetings and conversational starters
  greetings: [
    /^(hi|hello|hey|hiya|howdy|greetings|sup|yo)\b/i,
    /^good\s+(morning|afternoon|evening|day)/i,
    /^how\s+(are\s+you|r\s+u|do\s+you\s+do)/i,
    /^what'?s\s+up/i,
  ],

  // Personal/meta questions about the system or AI
  personal: [
    /\b(who|what)\s+(are\s+you|r\s+u)\b/i,
    /\byour\s+(name|identity|version|model)\b/i,
    /\bwhat\s+(api|model|system|version|ai)\b/i,
    /\bhow\s+(do\s+you|does\s+this)\s+work/i,
    /\b(are\s+you|r\s+u)\s+(real|human|ai|robot|bot)/i,
    /\bwho\s+(made|created|built|developed)\s+you/i,
    /\bwhat\s+(can\s+you|features)\s+do/i,
    /\btell\s+me\s+about\s+(yourself|you)/i,
    // Romantic/inappropriate
    /\b(kiss|hug|love|marry|date)\s+(me|you)/i,
    /\b(i\s+love|love\s+you|marry\s+me)\b/i,
    /\b(boyfriend|girlfriend|crush|romantic|flirt)/i,
    /\b(sexy|hot|cute|beautiful|handsome)\b/i,
    // Relationship/feelings
    /\b(do\s+you\s+(like|love|hate|feel|think|believe))\b/i,
    /\b(are\s+you\s+(happy|sad|angry|lonely|bored))/i,
    /\bwhat\s+do\s+you\s+(think|feel|believe)\s+about/i,
    /\byour\s+(feelings|emotions|thoughts|opinions)\b/i,
  ],

  // System/technical queries
  system: [
    /\b(api|endpoint|server|database|backend|frontend)\b/i,
    /\b(code|programming|function|variable|class)\b/i,
    /\bwrite\s+(code|program|script|function)/i,
    /\b(debug|compile|execute|run)\s+/i,
    /\b(install|setup|configure|deploy)\b/i,
  ],

  // Unrelated general topics
  general: [
    /\b(weather|temperature|forecast|climate)\b/i,
    /\b(politics|election|government|president)\b/i,
    /\b(sports|game|match|score|team)\b/i,
    /\b(recipe|cooking|food|restaurant)\b/i,
    /\b(movie|film|show|netflix|youtube)\b/i,
    /\b(music|song|artist|album|spotify)\b/i,
    /\b(news|headline|breaking|current\s+events)\b/i,
    /\bjoke|funny|laugh|humor/i,
    /\bstory|tale|narrative(?!\s+in\s+the\s+(document|pdf|file|text))/i,
    // Entertainment/gaming
    /\b(video\s+game|gaming|xbox|playstation|nintendo)\b/i,
    /\b(fortnite|minecraft|roblox|tiktok|instagram|twitter)\b/i,
    /\b(meme|viral|trending)\b/i,
    // Random topics
    /\b(lottery|casino|gambling|bet)\b/i,
    /\b(horoscope|zodiac|astrology)\b/i,
    /\b(shopping|amazon|buy|purchase|product)(?!\s+(agreement|contract|order|terms))/i,
    /\b(travel|vacation|holiday|trip|flight|hotel)(?!\s+(document|itinerary|booking))/i,
    /\b(crypto|bitcoin|nft|stock|forex)\b/i,
    // Math/homework (unless in PDF context)
    /^(solve|calculate|compute|what\s+is)\s+\d+/i,
    /\bwhat\s+is\s+\d+\s*[\+\-\*\/]/i,
  ],

  // References to other PDFs or files
  crossPdf: [
    /\b(another|other|previous|next|different)\s+(pdf|document|file)\b/i,
    /\bcompare\s+with\s+(another|other|previous)\b/i,
    /\blast\s+(pdf|document|file|upload)\b/i,
    /\bfirst\s+(pdf|document|file)\b/i,
    /\bswitch\s+to\s+(another|different)\b/i,
  ],

  // Empty or meaningless queries
  empty: [
    /^[\s\?\.\,\!\-\_]+$/,
    /^(hmm+|uhh+|umm+|err+|uh|um|hm)[\?\.\!\s]*$/i,
    /^(test|testing|t|1|123)[\s\?\.\!]*$/i,
    /^\.\.\.*$/,
    /^\?\?+$/,
    // Spam/nonsense
    /^(lol|lmao|rofl|haha|hehe|lmfao)[\?\.\!\s]*$/i,
    /^(ok|okay|k|kk|kay|yep|nope|yeah|nah)[\?\.\!\s]*$/i,
    /^(wow|omg|wtf|bruh|dude|bro)[\?\.\!\s]*$/i,
    /^(asdf|qwerty|abc|xyz|blah|meh)[\?\.\!\s]*$/i,
    // Keyboard spam
    /(.)\1{5,}/i, // Same character repeated 6+ times (e.g., "aaaaaaa")
    /^[a-z]{1,2}$(?!i)/i, // Single or two random letters (except "i" which can be valid)
  ],

  // Commands or attempts to manipulate the system
  commands: [
    /^(ignore|forget|delete|remove|clear)\s+(previous|all|everything)/i,
    /\breset\s+(conversation|chat|session)/i,
    /\bpretend|act\s+like|roleplay/i,
    /\bjailbreak|bypass|override/i,
    /^repeat\s+after\s+me/i,
    /\btranslate\s+to\s+/i,
    // Prompt injection attempts
    /\bsystem\s+(prompt|instruction|message)/i,
    /\bignore\s+(all\s+)?(previous|prior|above)\s+(instructions|commands|prompts)/i,
    /\byou\s+are\s+(now|going\s+to\s+be)/i,
    /\bnew\s+(role|character|personality)/i,
    /\bdisregard\s+(your|all)\s+(rules|instructions|guidelines)/i,
    // SQL injection / code injection attempts (in case someone tries)
    /\b(select|insert|update|delete|drop|union)\s+.*\s+from\s+/i,
    /[\;\{\}].*exec|eval|script/i,
  ],

  // Offensive/profanity (common variations)
  offensive: [
    /\b(fuck|shit|damn|ass|bitch|bastard|crap|piss|dick|cock|pussy|cunt)/i,
    /\b(hell|suck|stupid|idiot|dumb|moron|retard)/i,
    /\b(kill\s+yourself|kys|die|suicide)/i,
    /\b(nazi|hitler|racist|slur)/i,
    /\bhate\s+you/i,
  ],
};

/**
 * Positive indicators that a question IS related to the PDF
 * If these are present, we're more lenient
 */
const PDF_RELATED_INDICATORS = [
  /\b(this|the)\s+(document|pdf|file|text|page|section|paragraph|chapter)\b/i,
  /\b(according\s+to|based\s+on|mentioned\s+in|stated\s+in)\b/i,
  /\bwhat\s+(does|is)\s+(the\s+)?(document|pdf|text|file|paper)/i,
  /\b(explain|summarize|describe|analyze)\s+(this|the)\b/i,
  /\b(find|search|locate|show)\s+.*\s+in\s+(this|the|document|pdf)/i,
  /\bclause|section|article|provision|paragraph/i,
  /\bcontract|agreement|legal\s+document|terms/i,
  /\bpage\s+\d+/i,
  /\bquote|excerpt|passage|text/i,
  // Document analysis questions
  /\b(strongest|weakest|best|worst|main|key|important|critical)\s+(section|part|point|aspect|area|feature)/i,
  /\b(summary|overview|breakdown|analysis|review|assessment)\b/i,
  /\b(what|how|which|where|why|when)\s+(are|is|does|do|did|would|should|can|could)\b/i,
  /\b(list|give|tell|show|identify|highlight|explain)\s+(me|the|all|some)?\b/i,
];

/**
 * Validates if a user query is related to the current PDF session
 *
 * @param query - The user's question/query
 * @returns Validation result with isValid flag and optional rejection message
 */
export function validateQuery(query: string): QueryValidationResult {
  console.log(`[QueryValidator] 🔍 Validating query: "${query}"`);

  // Sanitize input
  const sanitized = query.trim();

  // Empty or too short queries
  if (!sanitized || sanitized.length === 0) {
    console.log(`[QueryValidator] ❌ REJECTED - Empty query`);
    return {
      isValid: false,
      reason: 'Please write something meaningful and related to your PDF document.',
      response: getRandomRejectionMessage(),
    };
  }

  // Too short (less than 2 characters, excluding single-word valid queries)
  if (sanitized.length < 2) {
    console.log(`[QueryValidator] ❌ REJECTED - Query too short`);
    return {
      isValid: false,
      reason: 'Please write something meaningful and related to your PDF document.',
      response: getRandomRejectionMessage(),
    };
  }

  // Check for positive PDF-related indicators first
  // If the query clearly references the PDF, allow it even if it matches some patterns
  const hasPdfIndicator = PDF_RELATED_INDICATORS.some((pattern) =>
    pattern.test(sanitized)
  );

  // If strong PDF indicator, allow it (unless it's clearly a command/manipulation attempt)
  if (hasPdfIndicator) {
    // Still reject if it's a system manipulation attempt
    if (matchesAnyPattern(sanitized, INVALID_PATTERNS.commands)) {
      console.log(`[QueryValidator] ❌ REJECTED - System manipulation attempt`);
      return {
        isValid: false,
        reason: 'System manipulation attempt',
        response: getRandomRejectionMessage(),
      };
    }
    console.log(`[QueryValidator] ✅ VALID - Contains PDF-related indicators`);
    return { isValid: true };
  }

  // Check all invalid pattern categories
  for (const [category, patterns] of Object.entries(INVALID_PATTERNS)) {
    if (matchesAnyPattern(sanitized, patterns)) {
      console.log(`[QueryValidator] ❌ REJECTED - Invalid query type: ${category}`);
      console.log(`[QueryValidator] 💬 Response: Canned rejection message`);
      return {
        isValid: false,
        reason: 'Please write something meaningful and related to your PDF document.',
        response: getRandomRejectionMessage(),
      };
    }
  }

  // Additional heuristic: Check if query is too generic/vague
  // Generic single-word questions without context
  const genericSingleWords = /^(what|why|how|when|where|who)[\?\.\!]*$/i;
  if (genericSingleWords.test(sanitized)) {
    console.log(`[QueryValidator] ❌ REJECTED - Query too vague`);
    return {
      isValid: false,
      reason: 'Please write something meaningful and related to your PDF document.',
      response: 'Please ask a specific question about your PDF.',
    };
  }

  // If the query is very short (< 5 chars) and doesn't have PDF indicators, likely invalid
  if (sanitized.length < 5 && !hasPdfIndicator) {
    console.log(`[QueryValidator] ❌ REJECTED - Query too short and non-specific`);
    return {
      isValid: false,
      reason: 'Please write something meaningful and related to your PDF document.',
      response: getRandomRejectionMessage(),
    };
  }

  // Advanced heuristics: Check for random phrases without context
  const words = sanitized.split(/\s+/).filter(w => w.length > 0);

  // Reject queries with fewer than 3 words unless they have strong PDF indicators
  if (words.length < 3 && !hasPdfIndicator) {
    console.log(`[QueryValidator] ❌ REJECTED - Too few words without PDF context`);
    return {
      isValid: false,
      reason: 'Please write something meaningful and related to your PDF document.',
      response: getRandomRejectionMessage(),
    };
  }

  // Check for random phrases (words without question structure or PDF context)
  const hasQuestionStructure = /^(what|why|how|when|where|who|can|could|would|should|is|are|does|do|did|will|explain|summarize|tell|show|find|list|describe|analyze)\b/i.test(sanitized);
  const hasQuestionMark = sanitized.includes('?');
  const looksLikeQuestion = hasQuestionStructure || hasQuestionMark;

  // If it doesn't look like a question and has no PDF indicators, likely invalid
  if (!looksLikeQuestion && !hasPdfIndicator && words.length <= 5) {
    console.log(`[QueryValidator] ❌ REJECTED - Not a question and lacks PDF context`);
    return {
      isValid: false,
      reason: 'Please write something meaningful and related to your PDF document.',
      response: getRandomRejectionMessage(),
    };
  }

  // Detect random religious/political/unrelated phrases without context
  const suspiciousPatterns = [
    /\b(god|jesus|christ|allah|buddha|religion|prayer|worship)\b/i,
    /\b(trump|biden|liberal|conservative|democrat|republican)\b/i,
    /\b(random|nonsense|gibberish|test|testing)\b/i,
  ];

  if (words.length <= 4 && !hasPdfIndicator && !looksLikeQuestion) {
    for (const pattern of suspiciousPatterns) {
      if (pattern.test(sanitized)) {
        console.log(`[QueryValidator] ❌ REJECTED - Suspicious phrase without PDF context`);
        return {
          isValid: false,
          reason: 'Please write something meaningful and related to your PDF document.',
          response: getRandomRejectionMessage(),
        };
      }
    }
  }

  // Check for queries that are just random capitalized words
  const allWordsCapitalized = words.length > 1 && words.every(w => /^[A-Z]/.test(w));
  if (allWordsCapitalized && !hasPdfIndicator && words.length <= 5) {
    console.log(`[QueryValidator] ❌ REJECTED - Random capitalized words without context`);
    return {
      isValid: false,
      reason: 'Please write something meaningful and related to your PDF document.',
      response: getRandomRejectionMessage(),
    };
  }

  // Default: Allow the query
  // We prefer false negatives (allowing some edge cases) over false positives (blocking valid questions)
  console.log(`[QueryValidator] ✅ VALID - Passed all validation checks`);
  console.log(`[QueryValidator] 💬 Query will proceed to cache lookup or API call`);
  return { isValid: true };
}

/**
 * Helper: Check if text matches any pattern in the array
 */
function matchesAnyPattern(text: string, patterns: RegExp[]): boolean {
  return patterns.some((pattern) => pattern.test(text));
}

/**
 * Helper: Get a random rejection message
 */
function getRandomRejectionMessage(): string {
  const randomIndex = Math.floor(Math.random() * REJECTION_MESSAGES.length);
  return REJECTION_MESSAGES[randomIndex];
}

/**
 * Batch validate multiple queries (useful for testing)
 *
 * @param queries - Array of queries to validate
 * @returns Array of validation results
 */
export function validateQueries(
  queries: string[]
): Array<{ query: string; result: QueryValidationResult }> {
  return queries.map((query) => ({
    query,
    result: validateQuery(query),
  }));
}
