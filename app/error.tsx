'use client';

import { useEffect } from 'react';
import { COLORS } from '@/lib/constants';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to console for debugging
    console.error('Application error:', error);
  }, [error]);

  const handleGoHome = () => {
    // Clear any problematic session storage
    try {
      sessionStorage.clear();
    } catch (e) {
      // Ignore errors when clearing storage (e.g., in private browsing)
    }
    window.location.href = '/';
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {/* Error Icon */}
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-red-100 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        {/* Error Message */}
        <h1
          className="text-2xl font-bold mb-3"
          style={{ color: COLORS.textPrimary }}
        >
          Something went wrong
        </h1>
        <p
          className="text-base mb-6"
          style={{ color: COLORS.textSecondary }}
        >
          We encountered an unexpected error. This might be due to browser compatibility issues or private browsing mode.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition-colors"
          >
            Try Again
          </button>
          <button
            onClick={handleGoHome}
            className="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors"
          >
            Go to Home
          </button>
        </div>

        {/* Help Text */}
        <p className="mt-6 text-sm text-gray-500">
          If this problem persists, try:
        </p>
        <ul className="mt-2 text-sm text-gray-500 text-left list-disc list-inside">
          <li>Disabling private/incognito browsing mode</li>
          <li>Clearing your browser cache</li>
          <li>Using a different browser</li>
        </ul>
      </div>
    </div>
  );
}
