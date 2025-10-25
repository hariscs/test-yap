/**
 * Usage Tracking Service
 *
 * This service implements the abuse prevention strategy with PER-TOOL tracking:
 * 1. Server-side enforcement with Firestore
 * 2. Daily reset at midnight (1 free analysis per tool per day)
 * 3. Timeout protection (5 seconds)
 * 4. User-specific tracking (authenticated users only)
 * 5. Separate limits per tool (user can use 11 tools = 11 PDFs/day total)
 *
 * Limits per authenticated user PER TOOL:
 * - 1 PDF analysis per tool per day (e.g., 1 for general, 1 for legal, 1 for medical)
 * - Resets at midnight UTC
 * - Max file size: 2MB
 * - Max pages: 3 pages
 *
 * Firestore structure:
 * users/{userId}/
 *   ├── profile: { email, displayName, photoURL }
 *   ├── usage/
 *       ├── general: { dailyCount: 0, lastReset: "2025-10-25", analyses: [...] }
 *       ├── legal: { dailyCount: 0, lastReset: "2025-10-25", analyses: [...] }
 *       └── medical: { dailyCount: 0, lastReset: "2025-10-25", analyses: [...] }
 */

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';

/**
 * User profile data structure in Firestore
 */
export interface UserProfile {
  userId: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: any; // Firestore timestamp
  updatedAt: any; // Firestore timestamp
}

/**
 * Per-tool usage data structure
 */
export interface ToolUsageData {
  dailyCount: number;
  lastReset: string; // YYYY-MM-DD format
  totalAnalyses: number;
  analyses: {
    timestamp: any; // Firestore timestamp
    fileName: string;
    fileSize: number;
  }[];
}

/**
 * Check if user has exceeded daily limit FOR A SPECIFIC TOOL
 * Returns true if user can proceed, false if limit exceeded
 *
 * TIMEOUT PROTECTION: Uses Promise.race with 5-second timeout
 *
 * @param userId - Firebase user ID
 * @param email - User email
 * @param toolId - Tool identifier (e.g., 'general', 'legal', 'medical')
 */
export async function checkUserUsageLimit(
  userId: string,
  email: string,
  toolId: string = 'general'
): Promise<{
  canProceed: boolean;
  remainingAnalyses: number;
  resetTime?: string;
  error?: string;
}> {
  // DEVELOPMENT MODE: If Firebase is not configured, allow all requests
  if (!db) {
    console.warn('WARNING: Firebase not configured - usage tracking disabled');
    return {
      canProceed: true,
      remainingAnalyses: 999,
    };
  }

  // Type guard: at this point db is guaranteed to be defined
  const firestore = db;

  try {
    // 5-second timeout protection
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Firestore timeout')), 5000)
    );

    const checkPromise = async () => {
      // Reference to user's profile doc
      const profileRef = doc(firestore, 'users', userId);

      // Reference to tool-specific usage doc
      const usageRef = doc(firestore, 'users', userId, 'usage', toolId);

      const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
      const dailyLimit = 1; // 1 free analysis per tool per day

      // Check if profile exists, create if not
      const profileDoc = await getDoc(profileRef);
      if (!profileDoc.exists()) {
        await setDoc(profileRef, {
          userId,
          email,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      // Check tool-specific usage
      const usageDoc = await getDoc(usageRef);

      if (!usageDoc.exists()) {
        // New tool for this user - create usage doc
        await setDoc(usageRef, {
          dailyCount: 0,
          lastReset: today,
          totalAnalyses: 0,
          analyses: [],
        });

        return {
          canProceed: true,
          remainingAnalyses: dailyLimit,
        };
      }

      const toolUsage = usageDoc.data() as ToolUsageData;

      // Check if we need to reset (new day)
      if (toolUsage.lastReset !== today) {
        // Reset daily count for new day
        await updateDoc(usageRef, {
          dailyCount: 0,
          lastReset: today,
        });

        return {
          canProceed: true,
          remainingAnalyses: dailyLimit,
        };
      }

      // Check if user has exceeded limit for THIS TOOL
      if (toolUsage.dailyCount >= dailyLimit) {
        // Calculate reset time (midnight UTC)
        const tomorrow = new Date();
        tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
        tomorrow.setUTCHours(0, 0, 0, 0);

        return {
          canProceed: false,
          remainingAnalyses: 0,
          resetTime: tomorrow.toISOString(),
        };
      }

      // User can proceed with this tool
      return {
        canProceed: true,
        remainingAnalyses: dailyLimit - toolUsage.dailyCount,
      };
    };

    return await Promise.race([checkPromise(), timeoutPromise]);
  } catch (error: any) {
    // Check if it's a "database not found" or "permission denied" error
    const errorMessage = error.message || '';

    // If Firestore database doesn't exist yet, allow access (development mode)
    if (
      errorMessage.includes('not found') ||
      errorMessage.includes('does not exist') ||
      errorMessage.includes('Missing or insufficient permissions') ||
      errorMessage.includes('PERMISSION_DENIED')
    ) {
      console.warn('WARNING: Firestore database not created yet - allowing access for development');
      return {
        canProceed: true,
        remainingAnalyses: 999,
      };
    }

    // For other errors (like network issues), fail closed (deny access)
    console.error('Firestore error:', errorMessage);
    return {
      canProceed: false,
      remainingAnalyses: 0,
      error: error.message || 'Failed to check usage limit',
    };
  }
}

/**
 * Increment user's analysis count after successful analysis FOR A SPECIFIC TOOL
 * Called after Claude API call succeeds
 *
 * TIMEOUT PROTECTION: Uses Promise.race with 5-second timeout
 *
 * @param userId - Firebase user ID
 * @param email - User email
 * @param toolId - Tool identifier (e.g., 'general', 'legal', 'medical')
 * @param fileName - PDF file name
 * @param fileSize - PDF file size in bytes
 */
export async function incrementUserUsage(
  userId: string,
  email: string,
  toolId: string = 'general',
  fileName: string = '',
  fileSize: number = 0
): Promise<{ success: boolean; error?: string }> {
  // DEVELOPMENT MODE: If Firebase is not configured, skip tracking
  if (!db) {
    console.warn('WARNING: Firebase not configured - usage tracking skipped');
    return { success: true };
  }

  // Type guard: at this point db is guaranteed to be defined
  const firestore = db;

  try {
    // 5-second timeout protection
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Firestore timeout')), 5000)
    );

    const incrementPromise = async () => {
      // Reference to user's profile doc
      const profileRef = doc(firestore, 'users', userId);

      // Reference to tool-specific usage doc
      const usageRef = doc(firestore, 'users', userId, 'usage', toolId);

      const today = new Date().toISOString().split('T')[0];

      // Ensure profile exists
      const profileDoc = await getDoc(profileRef);
      if (!profileDoc.exists()) {
        await setDoc(profileRef, {
          userId,
          email,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      // Update tool-specific usage
      const usageDoc = await getDoc(usageRef);

      if (!usageDoc.exists()) {
        // Create new tool usage doc
        await setDoc(usageRef, {
          dailyCount: 1,
          lastReset: today,
          totalAnalyses: 1,
          analyses: [
            {
              timestamp: serverTimestamp(),
              fileName,
              fileSize,
            },
          ],
        });
      } else {
        const toolUsage = usageDoc.data() as ToolUsageData;

        // Check if we need to reset for new day
        if (toolUsage.lastReset !== today) {
          await updateDoc(usageRef, {
            dailyCount: 1,
            lastReset: today,
            totalAnalyses: (toolUsage.totalAnalyses || 0) + 1,
            analyses: [
              {
                timestamp: serverTimestamp(),
                fileName,
                fileSize,
              },
            ],
          });
        } else {
          // Append to existing analyses (keep last 10)
          const updatedAnalyses = [
            ...toolUsage.analyses.slice(-9), // Keep last 9
            {
              timestamp: serverTimestamp(),
              fileName,
              fileSize,
            },
          ];

          await updateDoc(usageRef, {
            dailyCount: toolUsage.dailyCount + 1,
            totalAnalyses: (toolUsage.totalAnalyses || 0) + 1,
            analyses: updatedAnalyses,
          });
        }
      }

      return { success: true };
    };

    return await Promise.race([incrementPromise(), timeoutPromise]);
  } catch (error: any) {
    // Log error but don't block - analysis already happened
    console.error('Failed to increment usage:', error);
    return {
      success: false,
      error: error.message || 'Failed to update usage',
    };
  }
}

/**
 * Get user's current usage statistics FOR A SPECIFIC TOOL
 * Used for displaying remaining analyses to user
 *
 * @param userId - Firebase user ID
 * @param toolId - Tool identifier (e.g., 'general', 'legal', 'medical')
 */
export async function getUserUsageStats(
  userId: string,
  toolId: string = 'general'
): Promise<ToolUsageData | null> {
  if (!db) {
    return null;
  }

  const firestore = db;

  try {
    const usageRef = doc(firestore, 'users', userId, 'usage', toolId);
    const usageDoc = await getDoc(usageRef);

    if (!usageDoc.exists()) {
      return null;
    }

    return usageDoc.data() as ToolUsageData;
  } catch (error) {
    console.error('Failed to get usage stats:', error);
    return null;
  }
}

/**
 * Get all tools usage for a user
 * Returns usage data for all tools the user has accessed
 *
 * @param userId - Firebase user ID
 */
export async function getAllToolsUsageStats(
  userId: string
): Promise<Record<string, ToolUsageData>> {
  try {
    // For now, return empty object
    // In future, we could query all subcollections
    // But Firestore doesn't support root collection group queries easily
    return {};
  } catch (error) {
    console.error('Failed to get all tools usage:', error);
    return {};
  }
}

/**
 * Validate file size and page count
 * Called before processing PDF
 *
 * Limits:
 * - Max file size: 2MB (2,097,152 bytes)
 * - Max pages: 3 pages
 */
export function validateFileConstraints(
  fileSize: number,
  pageCount: number
): {
  valid: boolean;
  error?: string;
  maxFileSize?: string;
  maxPages?: number;
} {
  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB in bytes
  const MAX_PAGES = 3;

  if (fileSize > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File size exceeds limit of 2MB. Your file is ${(fileSize / 1024 / 1024).toFixed(2)}MB.`,
      maxFileSize: '2MB',
    };
  }

  if (pageCount > MAX_PAGES) {
    return {
      valid: false,
      error: `Page count exceeds limit of 3 pages. Your PDF has ${pageCount} pages.`,
      maxPages: MAX_PAGES,
    };
  }

  return { valid: true };
}
