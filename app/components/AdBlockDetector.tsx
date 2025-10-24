'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface AdBlockDetectorProps {
  /**
   * Custom title for the blocker message
   * @default "Ad Blocker Detected"
   */
  title?: string;
  /**
   * Custom description message
   * @default "We noticed you're using an ad blocker..."
   */
  message?: string;
  /**
   * URL to test for ad blocker detection
   * @default "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
   */
  testUrl?: string;
  /**
   * Delay in milliseconds before running detection
   * @default 1000
   */
  detectionDelay?: number;
  /**
   * Primary color for buttons and accents
   * @default "#6366f1"
   */
  primaryColor?: string;
  /**
   * Background color for the modal
   * @default "#ffffff"
   */
  backgroundColor?: string;
  /**
   * Text color
   * @default "#0f172a"
   */
  textColor?: string;
  /**
   * Secondary text color
   * @default "#475569"
   */
  secondaryTextColor?: string;
  /**
   * Whether to block the entire screen (true) or show a corner notification (false)
   * @default true
   */
  blockScreen?: boolean;
}

export default function AdBlockDetector({
  title = 'Ad Blocker Detected',
  message = "Please disable or pause your ad blocker on this site to continue. Ads help us keep our service free and accessible to everyone.",
  testUrl = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js',
  detectionDelay = 1000,
  primaryColor = '#6366f1',
  backgroundColor = '#ffffff',
  textColor = '#0f172a',
  secondaryTextColor = '#475569',
  blockScreen = true,
}: AdBlockDetectorProps) {
  const [isAdBlockEnabled, setIsAdBlockEnabled] = useState(false);
  const [reEnableCount, setReEnableCount] = useState(0);
  const [hasBeenDisabled, setHasBeenDisabled] = useState(false);

  useEffect(() => {
    let hasCountedReEnable = false;

    /*
     * PERFORMANCE & OPTIMIZATION NOTES:
     *
     * Current Implementation:
     * - Sends HEAD request to Google's ad server every 3 seconds
     * - Zero cost to our servers (requests go to external ad servers)
     * - Minor battery/CPU impact on user's browser
     * - Small bandwidth usage (~10-20 requests per minute)
     *
     * Optimization Options:
     *
     * 1. REDUCE FREQUENCY
     *    Change interval from 3s to 5-10s
     *    Trade-off: Slower detection of re-enabling
     *    const MONITOR_INTERVAL = 5000; // 5 seconds
     *
     * 2. STOP AFTER FIRST DETECTION
     *    Only detect initially, no continuous monitoring
     *    Trade-off: Won't catch users re-enabling ad blocker
     *    Remove setInterval, keep only initial setTimeout
     *
     * 3. THROTTLE MONITORING
     *    Check frequently at first (3s), then slow down (10s+)
     *    Trade-off: More complex logic
     *    Example: 3s for first minute, then 10s after
     *
     * 4. MONITOR ONLY WHEN ACTIVE
     *    Pause monitoring when tab is inactive (Page Visibility API)
     *    Trade-off: Won't detect changes in background tabs
     *    Use: document.addEventListener('visibilitychange', ...)
     *
     * 5. HYBRID APPROACH
     *    Initial detection + spot checks on user interaction
     *    Trade-off: Less comprehensive monitoring
     *    Monitor on mouse/keyboard events instead of interval
     */

    const detectAdBlock = async () => {
      try {
        // Try to fetch a common ad-related URL
        await fetch(testUrl, {
          method: 'HEAD',
          mode: 'no-cors',
        });

        // Ad blocker is currently disabled
        const wasEnabled = isAdBlockEnabled;
        setIsAdBlockEnabled(false);

        // Only count once per disable session
        if (!wasEnabled) {
          setHasBeenDisabled(true);
        }
      } catch (error) {
        // If fetch fails, likely ad blocker is enabled
        const wasDisabled = !isAdBlockEnabled;

        // User re-enabled ad blocker after having it disabled
        if (wasDisabled && hasBeenDisabled && !hasCountedReEnable) {
          setReEnableCount(prev => prev + 1);
          hasCountedReEnable = true;
        }

        setIsAdBlockEnabled(true);
      }
    };

    // Run detection after a short delay to avoid false positives
    const timer = setTimeout(() => {
      detectAdBlock();
    }, detectionDelay);

    // Set up continuous monitoring every 3 seconds
    const monitoringInterval = setInterval(() => {
      detectAdBlock();
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearInterval(monitoringInterval);
    };
  }, [testUrl, detectionDelay, isAdBlockEnabled, hasBeenDisabled]);

  const handleRefresh = () => {
    window.location.reload();
  };

  if (!isAdBlockEnabled) {
    return null;
  }

  // Dynamic messages based on re-enable count
  const getDisplayTitle = () => {
    if (reEnableCount >= 1) return "Ad Blocker Enabled Again";
    return title;
  };

  const getDisplayMessage = () => {
    if (reEnableCount >= 1) {
      return "It seems that your ad blocker has been enabled again. We kindly ask you to keep it disabled for this site to continue using our services. We monitor ad blocker status to ensure our service remains free and accessible to all users.";
    }
    return message;
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center animate-fade-in"
      style={{
        backgroundColor: blockScreen ? 'rgba(0, 0, 0, 0.85)' : 'transparent',
        backdropFilter: blockScreen ? 'blur(10px)' : 'none',
      }}
    >
      <div
        className="max-w-md w-full mx-4 rounded-2xl shadow-2xl p-8 border border-gray-200/50 backdrop-blur-sm"
        style={{
          backgroundColor,
        }}
      >
        <div className="flex flex-col items-center text-center">
          {/* Icon with Gradient */}
          <div className="relative mb-6">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500"
            >
              <AlertCircle
                className="w-10 h-10 text-white"
                strokeWidth={2.5}
              />
            </div>
            {/* Monitoring indicator badge */}
            {reEnableCount > 0 && (
              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center shadow-lg">
                {reEnableCount}
              </div>
            )}
          </div>

          {/* Title with Gradient */}
          <h2
            className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent"
          >
            {getDisplayTitle()}
          </h2>

          {/* Message */}
          <p
            className="text-base mb-8 leading-relaxed font-medium"
            style={{ color: textColor }}
          >
            {getDisplayMessage()}
          </p>

          {/* Refresh Button with Gradient */}
          <button
            onClick={handleRefresh}
            className="w-full px-6 py-3.5 rounded-xl font-bold text-white transition-all hover:scale-105 hover:shadow-xl shadow-lg flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600"
          >
            <RefreshCw className="w-5 h-5" />
            Refresh Page
          </button>

          {/* Help Text */}
          <div
            className="mt-6 px-5 py-4 rounded-lg bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-100 text-left"
          >
            <div className="font-bold text-sm mb-3" style={{ color: textColor }}>
              💡 Quick Steps:
            </div>
            <div className="space-y-2">
              <div className="text-sm flex items-start gap-2" style={{ color: secondaryTextColor }}>
                <span className="font-semibold shrink-0">1.</span>
                <span>Click your ad blocker icon in the browser toolbar</span>
              </div>
              <div className="text-sm flex items-start gap-2" style={{ color: secondaryTextColor }}>
                <span className="font-semibold shrink-0">2.</span>
                <span>Select "Pause on this site" or "Disable on this site"</span>
              </div>
              <div className="text-sm flex items-start gap-2" style={{ color: secondaryTextColor }}>
                <span className="font-semibold shrink-0">3.</span>
                <span>Click the refresh button above</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
