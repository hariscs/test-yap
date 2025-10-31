/**
 * Usage Stats Hook
 *
 * Fetches and manages user's daily usage statistics across all tools
 */

import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { getToolConfigClient } from '../toolConfigs';

export interface ToolUsage {
  toolId: string;
  toolName: string;
  dailyCount: number;
  dailyLimit: number;
  remainingToday: number;
  lastReset: string;
  totalAnalyses: number;
}

export interface UsageStats {
  currentTool: ToolUsage | null;
  allTools: ToolUsage[];
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const DAILY_LIMIT = 1; // Matches usageTracking.ts

export function useUsageStats(): UsageStats {
  const { user } = useAuth();
  const [currentTool, setCurrentTool] = useState<ToolUsage | null>(null);
  const [allTools, setAllTools] = useState<ToolUsage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsageStats = async () => {
    if (!user || !db) {
      setIsLoading(false);
      return;
    }

    // DUMMY MODE: Show unlimited usage
    if (process.env.NEXT_PUBLIC_DUMMY_MODE === 'true') {
      const toolConfig = getToolConfigClient();
      setCurrentTool({
        toolId: toolConfig.id,
        toolName: toolConfig.name,
        dailyCount: 0,
        dailyLimit: 999,
        remainingToday: 999,
        lastReset: new Date().toISOString().split('T')[0],
        totalAnalyses: 0,
      });
      setAllTools([]);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const userRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        // User hasn't used any tools yet
        const toolConfig = getToolConfigClient();
        setCurrentTool({
          toolId: toolConfig.id,
          toolName: toolConfig.name,
          dailyCount: 0,
          dailyLimit: DAILY_LIMIT,
          remainingToday: DAILY_LIMIT,
          lastReset: new Date().toISOString().split('T')[0],
          totalAnalyses: 0,
        });
        setAllTools([]);
        setIsLoading(false);
        return;
      }

      const userData = userDoc.data();
      const today = new Date().toISOString().split('T')[0];

      // Get current tool config
      const currentToolConfig = getToolConfigClient();
      const currentToolId = currentToolConfig.id;

      // Parse current tool usage
      const currentDailyCount = userData[`${currentToolId}_dailyCount`] || 0;
      const currentLastReset = userData[`${currentToolId}_lastReset`] || today;
      const currentTotalAnalyses = userData[`${currentToolId}_totalAnalyses`] || 0;

      // Reset if it's a new day
      const isNewDay = currentLastReset !== today;
      const effectiveDailyCount = isNewDay ? 0 : currentDailyCount;
      const remaining = Math.max(0, DAILY_LIMIT - effectiveDailyCount);

      setCurrentTool({
        toolId: currentToolId,
        toolName: currentToolConfig.name,
        dailyCount: effectiveDailyCount,
        dailyLimit: DAILY_LIMIT,
        remainingToday: remaining,
        lastReset: currentLastReset,
        totalAnalyses: currentTotalAnalyses,
      });

      // Parse all tool usage (for display purposes)
      const toolUsages: ToolUsage[] = [];
      const toolIds = ['general', 'legal', 'medical', 'finance', 'business', 'compliance', 'education', 'insurance', 'property', 'resume', 'invoice'];

      for (const toolId of toolIds) {
        const dailyCount = userData[`${toolId}_dailyCount`];
        const lastReset = userData[`${toolId}_lastReset`];
        const totalAnalyses = userData[`${toolId}_totalAnalyses`];

        // Only include tools that have been used
        if (dailyCount !== undefined || totalAnalyses !== undefined) {
          const isToolNewDay = lastReset !== today;
          const effectiveCount = isToolNewDay ? 0 : (dailyCount || 0);

          toolUsages.push({
            toolId,
            toolName: toolId.charAt(0).toUpperCase() + toolId.slice(1),
            dailyCount: effectiveCount,
            dailyLimit: DAILY_LIMIT,
            remainingToday: Math.max(0, DAILY_LIMIT - effectiveCount),
            lastReset: lastReset || today,
            totalAnalyses: totalAnalyses || 0,
          });
        }
      }

      setAllTools(toolUsages);
      setIsLoading(false);
    } catch (err: any) {
      console.error('Error fetching usage stats:', err);
      setError(err.message || 'Failed to load usage stats');
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsageStats();
  }, [user]);

  return {
    currentTool,
    allTools,
    isLoading,
    error,
    refresh: fetchUsageStats,
  };
}
