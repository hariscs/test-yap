/**
 * Usage Tracking Service
 *
 * This service implements the abuse prevention strategy:
 * 1. Server-side enforcement with Firestore
 * 2. Daily reset at midnight (1 free analysis per day)
 * 3. Timeout protection (5 seconds)
 * 4. User-specific tracking (authenticated users only)
 *
 * Limits per authenticated user:
 * - 1 PDF analysis per day
 * - Resets at midnight UTC
 * - Max file size: 2MB
 * - Max pages: 3 pages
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
 * User usage data structure in Firestore
 */
export interface UserUsageData {
  userId: string;
  email: string;
  dailyAnalysisCount: number;
  lastAnalysisDate: string; // YYYY-MM-DD format
  totalAnalyses: number;
  createdAt: any; // Firestore timestamp
  updatedAt: any; // Firestore timestamp
}

/**
 * Check if user has exceeded daily limit
 * Returns true if user can proceed, false if limit exceeded
 *
 * TIMEOUT PROTECTION: Uses Promise.race with 5-second timeout
 */
export async function checkUserUsageLimit(
  userId: string,
  email: string
): Promise<{
  canProceed: boolean;
  remainingAnalyses: number;
  resetTime?: string;
  error?: string;
}> {
  // DEVELOPMENT MODE: If Firebase is not configured, allow all requests
  if (!db) {
    console.warn('⚠️  Firebase not configured - usage tracking disabled');
    return {
      canProceed: true,
      remainingAnalyses: 999,
    };
  }

  try {
    // 5-second timeout protection
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Firestore timeout')), 5000)
    );

    const checkPromise = async () => {
      const userDocRef = doc(db, 'users', userId);
      const userDoc = await getDoc(userDocRef);

      const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
      const dailyLimit = 1; // 1 free analysis per day

      if (!userDoc.exists()) {
        // New user - create document
        await setDoc(userDocRef, {
          userId,
          email,
          dailyAnalysisCount: 0,
          lastAnalysisDate: today,
          totalAnalyses: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        return {
          canProceed: true,
          remainingAnalyses: dailyLimit,
        };
      }

      const userData = userDoc.data() as UserUsageData;

      // Check if we need to reset (new day)
      if (userData.lastAnalysisDate !== today) {
        // Reset daily count for new day
        await updateDoc(userDocRef, {
          dailyAnalysisCount: 0,
          lastAnalysisDate: today,
          updatedAt: serverTimestamp(),
        });

        return {
          canProceed: true,
          remainingAnalyses: dailyLimit,
        };
      }

      // Check if user has exceeded limit
      if (userData.dailyAnalysisCount >= dailyLimit) {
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

      // User can proceed
      return {
        canProceed: true,
        remainingAnalyses: dailyLimit - userData.dailyAnalysisCount,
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
      console.warn('⚠️  Firestore database not created yet - allowing access for development');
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
 * Increment user's analysis count after successful analysis
 * Called after Claude API call succeeds
 *
 * TIMEOUT PROTECTION: Uses Promise.race with 5-second timeout
 */
export async function incrementUserUsage(
  userId: string,
  email: string
): Promise<{ success: boolean; error?: string }> {
  // DEVELOPMENT MODE: If Firebase is not configured, skip tracking
  if (!db) {
    console.warn('⚠️  Firebase not configured - usage tracking skipped');
    return { success: true };
  }

  try {
    // 5-second timeout protection
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Firestore timeout')), 5000)
    );

    const incrementPromise = async () => {
      const userDocRef = doc(db, 'users', userId);
      const userDoc = await getDoc(userDocRef);

      const today = new Date().toISOString().split('T')[0];

      if (!userDoc.exists()) {
        // Create new user document
        await setDoc(userDocRef, {
          userId,
          email,
          dailyAnalysisCount: 1,
          lastAnalysisDate: today,
          totalAnalyses: 1,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        const userData = userDoc.data() as UserUsageData;

        // Check if we need to reset for new day
        if (userData.lastAnalysisDate !== today) {
          await updateDoc(userDocRef, {
            dailyAnalysisCount: 1,
            lastAnalysisDate: today,
            totalAnalyses: (userData.totalAnalyses || 0) + 1,
            updatedAt: serverTimestamp(),
          });
        } else {
          await updateDoc(userDocRef, {
            dailyAnalysisCount: userData.dailyAnalysisCount + 1,
            totalAnalyses: (userData.totalAnalyses || 0) + 1,
            updatedAt: serverTimestamp(),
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
 * Get user's current usage statistics
 * Used for displaying remaining analyses to user
 */
export async function getUserUsageStats(
  userId: string
): Promise<UserUsageData | null> {
  try {
    const userDocRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userDocRef);

    if (!userDoc.exists()) {
      return null;
    }

    return userDoc.data() as UserUsageData;
  } catch (error) {
    console.error('Failed to get usage stats:', error);
    return null;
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
