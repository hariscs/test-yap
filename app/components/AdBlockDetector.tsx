'use client';

import { useEffect, useState } from 'react';
import { COLORS } from '@/lib/constants';

export default function AdBlockDetector() {
  const [isAdBlockEnabled, setIsAdBlockEnabled] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const detectAdBlock = async () => {
      try {
        // Try to fetch a common ad-related URL
        const response = await fetch(
          'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js',
          {
            method: 'HEAD',
            mode: 'no-cors',
          }
        );
        setIsAdBlockEnabled(false);
      } catch (error) {
        // If fetch fails, likely ad blocker is enabled
        setIsAdBlockEnabled(true);
        setShowMessage(true);
      }
    };

    // Run detection after a short delay to avoid false positives
    const timer = setTimeout(() => {
      detectAdBlock();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (!isAdBlockEnabled || !showMessage) {
    return null;
  }

  return (
    <div
      className="fixed bottom-4 right-4 max-w-sm rounded-lg shadow-2xl p-6 z-50 border"
      style={{
        backgroundColor: COLORS.white,
        borderColor: COLORS.border,
      }}
    >
      <div className="flex items-start gap-4">
        <div
          className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: COLORS.primary }}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            style={{ color: COLORS.white }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <div className="flex-1">
          <h3
            className="text-lg font-semibold mb-2"
            style={{ color: COLORS.textPrimary }}
          >
            Ad Blocker Detected
          </h3>
          <p className="text-sm mb-4" style={{ color: COLORS.textSecondary }}>
            We noticed you are using an ad blocker. While we respect your choice, ads
            help us keep our service free and accessible to everyone.
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setShowMessage(false)}
              className="text-sm px-4 py-2 rounded-lg font-medium transition-colors"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.white,
              }}
            >
              Got it
            </button>
            <button
              onClick={() => setShowMessage(false)}
              className="text-sm px-4 py-2 rounded-lg font-medium transition-colors"
              style={{
                backgroundColor: COLORS.gray100,
                color: COLORS.textPrimary,
              }}
            >
              Dismiss
            </button>
          </div>
        </div>

        <button
          onClick={() => setShowMessage(false)}
          className="flex-shrink-0 p-1 rounded-lg hover:bg-gray-100 transition-colors"
          style={{ color: COLORS.textSecondary }}
          aria-label="Close"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
