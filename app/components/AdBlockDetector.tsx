'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { COLORS, GRADIENTS } from '@/lib/constants';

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
      className="fixed bottom-4 right-4 max-w-sm rounded-2xl shadow-2xl p-6 z-50 border backdrop-blur-sm animate-fade-in"
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderColor: COLORS.border,
      }}
    >
      <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${GRADIENTS.iconLight} flex items-center justify-center shadow-lg`}>
          <AlertCircle className="w-6 h-6 text-white" strokeWidth={2} />
        </div>

        <div className="flex-1">
          <h3
            className="text-lg font-display font-bold mb-2"
            style={{ color: COLORS.textPrimary }}
          >
            Ad Blocker Detected
          </h3>
          <p className="text-sm mb-4 font-inter leading-relaxed" style={{ color: COLORS.textSecondary }}>
            We noticed you're using an ad blocker. While we respect your choice, ads
            help us keep our service free and accessible to everyone.
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setShowMessage(false)}
              className={`text-sm px-5 py-2.5 rounded-xl font-display font-semibold text-white bg-gradient-to-r ${GRADIENTS.primaryLight} hover:${GRADIENTS.primaryDark} transition-all hover:scale-105 shadow-lg`}
            >
              Got it
            </button>
            <button
              onClick={() => setShowMessage(false)}
              className="text-sm px-5 py-2.5 rounded-xl font-display font-medium transition-all hover:bg-gray-200"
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
          className="flex-shrink-0 p-1.5 rounded-xl hover:bg-gray-100 transition-colors"
          style={{ color: COLORS.textSecondary }}
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
