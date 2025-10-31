/**
 * Usage Tracking Service (Flat Structure)
 *
 * This service implements per-tool usage tracking in a FLAT document structure:
 * - 1 PDF analysis per tool per day
 * - All tool usage stored in single user document
 * - Resets at midnight UTC
 *
 * Firestore structure:
 * users/{userId}
 *   - uid: string
 *   - email: string
 *   - createdAt: timestamp
 *   - updatedAt: timestamp
 *   - medical_dailyCount: number
 *   - medical_lastReset: "YYYY-MM-DD"
 *   - medical_totalAnalyses: number
 *   - legal_dailyCount: number
 *   - legal_lastReset: "YYYY-MM-DD"
 *   - legal_totalAnalyses: number
 *   - general_dailyCount: number
 *   - general_lastReset: "YYYY-MM-DD"
 *   - general_totalAnalyses: number
 */

import {
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';

/**
 * Check if user has exceeded daily limit FOR A SPECIFIC TOOL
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
  console.log(`[UsageTracking] 🔍 Checking usage limit for user: ${userId}, tool: ${toolId}`);

  // DUMMY MODE: Unlimited usage
  if (process.env.NEXT_PUBLIC_DUMMY_MODE === 'true') {
    console.log('[UsageTracking] 🎭 DUMMY MODE: Unlimited usage allowed');
    return { canProceed: true, remainingAnalyses: 999 };
  }

  if (!db) {
    console.error('[UsageTracking] ❌ ERROR: Firebase not configured');
    throw new Error('Firebase is not configured. Please check your environment variables.');
  }

  const firestore = db;

  try {
    const userRef = doc(firestore, 'users', userId);
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const dailyLimit = 1;

    console.log(`[UsageTracking] 📅 Today's date: ${today}, Daily limit: ${dailyLimit}`);

    // Field names for this specific tool
    const dailyCountField = `${toolId}_dailyCount`;
    const lastResetField = `${toolId}_lastReset`;
    const totalAnalysesField = `${toolId}_totalAnalyses`;

    // Get user document FROM SERVER (bypass cache to get fresh data)
    const userDoc = await getDocFromServer(userRef);

    if (!userDoc.exists()) {
      // Create new user document
      console.log(`[UsageTracking] 👤 Creating new user document`);
      await setDoc(userRef, {
        uid: userId,
        email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        [dailyCountField]: 0,
        [lastResetField]: today,
        [totalAnalysesField]: 0,
      });

      console.log(`[UsageTracking] ✅ CAN PROCEED - Remaining: ${dailyLimit}`);
      return {
        canProceed: true,
        remainingAnalyses: dailyLimit,
      };
    }

    const userData = userDoc.data();
    const dailyCount = userData[dailyCountField] || 0;
    const lastReset = userData[lastResetField] || today;

    console.log(`[UsageTracking] 📊 Current usage for ${toolId}: dailyCount=${dailyCount}, lastReset=${lastReset}`);

    // Check if we need to reset (new day)
    if (lastReset !== today) {
      console.log(`[UsageTracking] 🔄 New day detected! Resetting ${toolId} dailyCount from ${dailyCount} to 0`);
      await updateDoc(userRef, {
        [dailyCountField]: 0,
        [lastResetField]: today,
        updatedAt: serverTimestamp(),
      });

      console.log(`[UsageTracking] ✅ CAN PROCEED - Remaining: ${dailyLimit}`);
      return {
        canProceed: true,
        remainingAnalyses: dailyLimit,
      };
    }

    // Check if user has exceeded limit for THIS TOOL
    if (dailyCount >= dailyLimit) {
      const tomorrow = new Date();
      tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
      tomorrow.setUTCHours(0, 0, 0, 0);

      console.log(`[UsageTracking] ❌ LIMIT EXCEEDED - ${toolId} dailyCount: ${dailyCount} >= limit: ${dailyLimit}`);
      console.log(`[UsageTracking] ⏰ Resets at: ${tomorrow.toISOString()}`);

      return {
        canProceed: false,
        remainingAnalyses: 0,
        resetTime: tomorrow.toISOString(),
      };
    }

    const remaining = dailyLimit - dailyCount;
    console.log(`[UsageTracking] ✅ CAN PROCEED - Remaining: ${remaining}`);
    return {
      canProceed: true,
      remainingAnalyses: remaining,
    };
  } catch (error: any) {
    console.error(`[UsageTracking] 🚨 ERROR:`, error);
    return {
      canProceed: false,
      remainingAnalyses: 0,
      error: error.message || 'Failed to check usage limit',
    };
  }
}

/**
 * Increment user's analysis count after successful analysis FOR A SPECIFIC TOOL
 */
export async function incrementUserUsage(
  userId: string,
  email: string,
  toolId: string = 'general',
  fileName: string = '',
  fileSize: number = 0
): Promise<{ success: boolean; error?: string }> {
  console.log(`[UsageTracking] ➕ Incrementing usage for user: ${userId}, tool: ${toolId}`);

  // DUMMY MODE: Skip tracking
  if (process.env.NEXT_PUBLIC_DUMMY_MODE === 'true') {
    console.log('[UsageTracking] 🎭 DUMMY MODE: Skipping usage tracking');
    return { success: true };
  }

  if (!db) {
    console.error('[UsageTracking] ❌ ERROR: Firebase not configured');
    throw new Error('Firebase is not configured. Please check your environment variables.');
  }

  const firestore = db;

  try {
    const userRef = doc(firestore, 'users', userId);
    const today = new Date().toISOString().split('T')[0];

    // Field names for this specific tool
    const dailyCountField = `${toolId}_dailyCount`;
    const lastResetField = `${toolId}_lastReset`;
    const totalAnalysesField = `${toolId}_totalAnalyses`;
    const lastAnalysisField = `${toolId}_lastAnalysisAt`;

    // Get user document
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) {
      // Create new user document with first analysis
      console.log(`[UsageTracking] 👤 Creating new user document with first analysis`);
      await setDoc(userRef, {
        uid: userId,
        email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        [dailyCountField]: 1,
        [lastResetField]: today,
        [totalAnalysesField]: 1,
        [lastAnalysisField]: serverTimestamp(),
      });
      console.log(`[UsageTracking] ✅ INCREMENT SUCCESS - ${toolId} dailyCount set to 1`);
      return { success: true };
    }

    const userData = userDoc.data();
    const dailyCount = userData[dailyCountField] || 0;
    const lastReset = userData[lastResetField] || today;
    const totalAnalyses = userData[totalAnalysesField] || 0;

    console.log(`[UsageTracking] 📊 Current ${toolId} dailyCount before increment: ${dailyCount}`);

    // Check if we need to reset for new day
    if (lastReset !== today) {
      console.log(`[UsageTracking] 🔄 New day - resetting ${toolId} to dailyCount=1`);
      await updateDoc(userRef, {
        [dailyCountField]: 1,
        [lastResetField]: today,
        [totalAnalysesField]: totalAnalyses + 1,
        [lastAnalysisField]: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      console.log(`[UsageTracking] ✅ INCREMENT SUCCESS - ${toolId} dailyCount reset to 1 for new day`);
    } else {
      const newDailyCount = dailyCount + 1;
      console.log(`[UsageTracking] ➕ Incrementing ${toolId} dailyCount: ${dailyCount} → ${newDailyCount}`);

      await updateDoc(userRef, {
        [dailyCountField]: newDailyCount,
        [totalAnalysesField]: totalAnalyses + 1,
        [lastAnalysisField]: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      console.log(`[UsageTracking] ✅ INCREMENT SUCCESS - ${toolId} dailyCount now ${newDailyCount}`);
    }

    console.log(`[UsageTracking] 🎉 Increment completed successfully`);
    return { success: true };
  } catch (error: any) {
    console.error(`[UsageTracking] ❌ FAILED to increment usage:`, error);
    return {
      success: false,
      error: error.message || 'Failed to update usage',
    };
  }
}
