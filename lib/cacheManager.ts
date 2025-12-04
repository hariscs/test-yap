/**
 * CacheManager - In-memory cache for PDF analysis results
 *
 * This manager stores Claude Sonnet 4.5 analysis results to avoid redundant API calls.
 * Data is session-limited and expires when the session ends.
 *
 * Features:
 * - Store/retrieve PDF analysis results by session ID
 * - Automatic expiration after configurable TTL
 * - Memory-efficient (no database persistence needed)
 * - Thread-safe for concurrent access
 */

import { PDFCacheData, QnAPair } from './types/cache';

/**
 * Cache entry with expiration timestamp
 */
interface CacheEntry {
  data: PDFCacheData;
  expiresAt: number; // Unix timestamp when this entry expires
}

class CacheManager {
  private cache: Map<string, CacheEntry>;
  private toolConfigs: Map<string, string>; // sessionId -> toolConfigId mapping
  private defaultTTL: number; // Time-to-live in milliseconds

  constructor(ttlMinutes: number = 60) {
    this.cache = new Map();
    this.toolConfigs = new Map();
    this.defaultTTL = ttlMinutes * 60 * 1000; // Convert to milliseconds

    // Clean up expired entries every 5 minutes
    this.startCleanupTimer();
  }

  /**
   * Store PDF analysis results in cache
   * @param sessionId - Unique identifier for the PDF session
   * @param data - Complete analysis results from Claude Sonnet
   */
  set(sessionId: string, data: PDFCacheData): void {
    const expiresAt = Date.now() + this.defaultTTL;

    this.cache.set(sessionId, {
      data,
      expiresAt,
    });

    console.log(`[CacheManager] ✅ STORED analysis for session: ${sessionId}`);
    console.log(`[CacheManager] 📊 Cached ${data.qnaSet.length} Q&A pairs`);
    console.log(`[CacheManager] 📋 Current cache size: ${this.cache.size} entries`);
    console.log(`[CacheManager] 📋 All cached sessions:`, Array.from(this.cache.keys()));
  }

  /**
   * Retrieve cached PDF analysis results
   * @param sessionId - Unique identifier for the PDF session
   * @returns Cached data or null if not found/expired
   */
  get(sessionId: string): PDFCacheData | null {
    console.log(`[CacheManager] 🔎 Looking for session: ${sessionId}`);
    console.log(`[CacheManager] 📋 Current cache size: ${this.cache.size} entries`);
    console.log(`[CacheManager] 📋 Available sessions:`, Array.from(this.cache.keys()));

    const entry = this.cache.get(sessionId);

    if (!entry) {
      console.log(`[CacheManager] ❌ MISS - No cache entry for session: ${sessionId}`);
      return null;
    }

    // Check if entry has expired
    if (Date.now() > entry.expiresAt) {
      console.log(`[CacheManager] ⏰ EXPIRED - Cache entry expired for session: ${sessionId}`);
      this.cache.delete(sessionId);
      return null;
    }

    console.log(`[CacheManager] ✅ HIT - Retrieved cache for session: ${sessionId}`);
    return entry.data;
  }

  /**
   * Check if a session exists in cache and is not expired
   * @param sessionId - Unique identifier for the PDF session
   * @returns True if valid cache entry exists
   */
  has(sessionId: string): boolean {
    const entry = this.cache.get(sessionId);

    if (!entry) {
      return false;
    }

    // Check expiration
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(sessionId);
      return false;
    }

    return true;
  }

  /**
   * Store tool config ID for a session
   * @param sessionId - Unique identifier for the PDF session
   * @param toolConfigId - Tool config ID (e.g., 'general', 'legal')
   */
  setToolConfig(sessionId: string, toolConfigId: string): void {
    this.toolConfigs.set(sessionId, toolConfigId);
  }

  /**
   * Get tool config ID for a session
   * @param sessionId - Unique identifier for the PDF session
   * @returns Tool config ID or 'general' as default
   */
  getToolConfig(sessionId: string): string {
    return this.toolConfigs.get(sessionId) || 'general';
  }

  /**
   * Remove a specific session from cache
   * @param sessionId - Unique identifier for the PDF session
   * @returns True if entry was deleted
   */
  delete(sessionId: string): boolean {
    this.toolConfigs.delete(sessionId);
    return this.cache.delete(sessionId);
  }

  /**
   * Clear all cached data
   */
  clear(): void {
    this.cache.clear();
    this.toolConfigs.clear();
  }

  /**
   * Get cache statistics
   */
  getStats() {
    const entries = Array.from(this.cache.entries());
    const activeEntries = entries.filter(([_, entry]) => Date.now() <= entry.expiresAt);

    return {
      totalEntries: this.cache.size,
      activeEntries: activeEntries.length,
      expiredEntries: entries.length - activeEntries.length,
      memoryUsage: this.estimateMemoryUsage(),
    };
  }

  /**
   * Find matching Q&A pair from cache based on user question
   * Uses fuzzy matching to find best match
   *
   * @param sessionId - PDF session ID
   * @param userQuestion - Question from user
   * @param threshold - Minimum similarity score (0-1) to consider a match
   * @returns Matching QnA pair or null
   */
  findMatchingQnA(
    sessionId: string,
    userQuestion: string,
    threshold: number = 0.7
  ): QnAPair | null {
    console.log(`[CacheManager] 🔍 Searching for match: "${userQuestion}"`);

    const cacheData = this.get(sessionId);

    if (!cacheData || !cacheData.qnaSet.length) {
      console.log(`[CacheManager] ❌ No cache data available for matching`);
      return null;
    }

    // Normalize user question for matching
    const normalizedQuestion = userQuestion.toLowerCase().trim();
    let bestMatch: { qna: QnAPair; score: number } | null = null;

    for (const qna of cacheData.qnaSet) {
      const normalizedCachedQ = qna.question.toLowerCase().trim();

      // Calculate similarity score
      const score = this.calculateSimilarity(normalizedQuestion, normalizedCachedQ);

      if (score >= threshold && (!bestMatch || score > bestMatch.score)) {
        bestMatch = { qna, score };
      }
    }

    if (bestMatch) {
      console.log(`[CacheManager] ✅ CACHE HIT! Found match with ${(bestMatch.score * 100).toFixed(0)}% similarity`);
      console.log(`[CacheManager] 📝 Matched question: "${bestMatch.qna.question}"`);
      console.log(`[CacheManager] 💬 Response source: CACHED ANSWER`);
      return bestMatch.qna;
    }

    console.log(`[CacheManager] ❌ No match found (best score below ${threshold * 100}% threshold)`);
    console.log(`[CacheManager] 💬 Response source: WILL CALL CLAUDE API`);
    return null;
  }

  /**
   * Get suggested questions based on partial user input
   * @param sessionId - PDF session ID
   * @param partialInput - Partial question from user
   * @param limit - Maximum number of suggestions
   * @returns Array of suggested questions
   */
  getSuggestedQuestions(
    sessionId: string,
    partialInput: string,
    limit: number = 5
  ): QnAPair[] {
    const cacheData = this.get(sessionId);

    if (!cacheData || !cacheData.qnaSet.length) {
      return [];
    }

    // If no input, return random questions
    if (!partialInput.trim()) {
      return this.getRandomQuestions(sessionId, limit);
    }

    // Find questions that match the partial input
    const normalizedInput = partialInput.toLowerCase().trim();
    const matches: Array<{ qna: QnAPair; score: number }> = [];

    for (const qna of cacheData.qnaSet) {
      const normalizedQ = qna.question.toLowerCase();

      // Check if question contains the input or calculate similarity
      let score = 0;

      if (normalizedQ.includes(normalizedInput)) {
        // Direct substring match gets high score
        score = 0.9;
      } else {
        // Use similarity calculation
        score = this.calculateSimilarity(normalizedInput, normalizedQ);
      }

      if (score > 0.3) {
        // Lower threshold for suggestions
        matches.push({ qna, score });
      }
    }

    // Sort by score and return top matches
    return matches
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(m => m.qna);
  }

  /**
   * Get random questions from cache for initial suggestions
   * @param sessionId - PDF session ID
   * @param count - Number of random questions
   * @returns Array of random Q&A pairs
   */
  getRandomQuestions(sessionId: string, count: number = 4): QnAPair[] {
    const cacheData = this.get(sessionId);

    if (!cacheData || !cacheData.qnaSet.length) {
      return [];
    }

    // Shuffle and return random questions
    const shuffled = [...cacheData.qnaSet].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }

  /**
   * Calculate similarity between two strings (simple Levenshtein-based)
   * @returns Similarity score between 0 and 1
   */
  private calculateSimilarity(str1: string, str2: string): number {
    // Simple word-based similarity
    const words1 = str1.split(/\s+/);
    const words2 = str2.split(/\s+/);

    let matches = 0;
    for (const word1 of words1) {
      if (word1.length < 3) continue; // Skip short words

      for (const word2 of words2) {
        if (word2.includes(word1) || word1.includes(word2)) {
          matches++;
          break;
        }
      }
    }

    const maxWords = Math.max(words1.length, words2.length);
    return maxWords > 0 ? matches / maxWords : 0;
  }

  /**
   * Start automatic cleanup of expired entries
   */
  private startCleanupTimer(): void {
    // Run cleanup every 5 minutes
    setInterval(() => {
      this.cleanupExpiredEntries();
    }, 5 * 60 * 1000);
  }

  /**
   * Remove all expired entries from cache
   */
  private cleanupExpiredEntries(): void {
    const now = Date.now();
    let removed = 0;

    for (const [sessionId, entry] of this.cache.entries()) {
      if (now > entry.expiresAt) {
        this.cache.delete(sessionId);
        removed++;
      }
    }
  }

  /**
   * Estimate memory usage of cache (rough estimate)
   */
  private estimateMemoryUsage(): string {
    let totalSize = 0;

    for (const [sessionId, entry] of this.cache.entries()) {
      // Rough estimation
      totalSize += sessionId.length * 2; // chars * 2 bytes
      totalSize += JSON.stringify(entry.data).length * 2;
    }

    // Convert to human-readable format
    if (totalSize < 1024) {
      return `${totalSize} bytes`;
    } else if (totalSize < 1024 * 1024) {
      return `${(totalSize / 1024).toFixed(2)} KB`;
    } else {
      return `${(totalSize / (1024 * 1024)).toFixed(2)} MB`;
    }
  }
}

// Use global to persist cache across hot reloads in development
// This prevents the cache from being reset when modules are re-imported
declare global {
  // eslint-disable-next-line no-var
  var __cacheManager: CacheManager | undefined;
}

// Export singleton instance - use global in development to persist across hot reloads
export const cacheManager = global.__cacheManager || new CacheManager(60); // 60 minutes TTL

// Store in global for development hot reloading
if (process.env.NODE_ENV !== 'production') {
  global.__cacheManager = cacheManager;
}

console.log('[CacheManager] 🚀 Instance initialized, cache size:', cacheManager.getStats().totalEntries);

// Export class for testing
export default CacheManager;
