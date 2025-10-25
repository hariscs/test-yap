'use client';

/**
 * Limit Exceeded Modal
 *
 * Blocking modal shown when user has exceeded their daily limit.
 * Shows when limit will reset.
 *
 * Types of limits:
 * - Daily analysis limit (1 per day)
 * - File size limit (2MB)
 * - Page count limit (3 pages)
 */

import { useEffect, useState } from 'react';

interface LimitModalProps {
  isOpen: boolean;
  limitType: 'daily' | 'fileSize' | 'pageCount';
  resetTime?: string; // ISO string for daily limit reset
  fileSize?: number; // For file size errors
  pageCount?: number; // For page count errors
  onClose: () => void;
}

export default function LimitModal({
  isOpen,
  limitType,
  resetTime,
  fileSize,
  pageCount,
  onClose,
}: LimitModalProps) {
  const [timeUntilReset, setTimeUntilReset] = useState<string>('');

  useEffect(() => {
    if (limitType === 'daily') {
      const updateCountdown = () => {
        const now = new Date();

        // Calculate next midnight UTC
        const tomorrow = new Date();
        tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
        tomorrow.setUTCHours(0, 0, 0, 0);

        const diff = tomorrow.getTime() - now.getTime();

        if (diff <= 0) {
          setTimeUntilReset('Available now!');
          return;
        }

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        setTimeUntilReset(`${hours}h ${minutes}m ${seconds}s`);
      };

      updateCountdown();
      const interval = setInterval(updateCountdown, 1000); // Update every second

      return () => clearInterval(interval);
    }
  }, [limitType]);

  if (!isOpen) return null;

  const getContent = () => {
    switch (limitType) {
      case 'daily':
        return {
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          ),
          title: 'Daily Limit Reached',
          description:
            "You've used your 1 free PDF analysis for today. Come back tomorrow for another free analysis!",
          details: (
            <div className="space-y-4">
              <div className="rounded-lg bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-400/30 p-6">
                <div className="text-center">
                  <p className="text-sm text-orange-200 mb-3 font-medium">Your limit resets in</p>
                  <div className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-black/30">
                    <svg className="w-5 h-5 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-3xl font-bold text-white font-mono tracking-wider">{timeUntilReset || 'Calculating...'}</p>
                  </div>
                  <p className="text-xs text-orange-300 mt-3">Resets at midnight UTC (00:00)</p>
                </div>
              </div>

              {/* Free Reminder */}
              <div className="rounded-lg bg-green-500/10 border border-green-400/20 p-4">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="text-sm text-green-300 font-semibold">Always Free</p>
                    <p className="text-xs text-green-400 mt-1">1 PDF analysis per day, every day. No credit card, no payment ever.</p>
                  </div>
                </div>
              </div>
            </div>
          ),
        };

      case 'fileSize':
        return {
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          ),
          title: 'File Too Large',
          description: 'Your PDF exceeds the maximum file size limit.',
          details: (
            <div className="rounded-lg bg-gray-800/50 p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-400">Your file:</span>
                <span className="text-sm font-semibold text-red-400">
                  {fileSize ? (fileSize / 1024 / 1024).toFixed(2) : '?'}MB
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Maximum allowed:</span>
                <span className="text-sm font-semibold text-green-400">2MB</span>
              </div>
              <p className="mt-3 text-xs text-gray-400">
                Try compressing your PDF or selecting a smaller document.
              </p>
            </div>
          ),
        };

      case 'pageCount':
        return {
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
          ),
          title: 'Too Many Pages',
          description: 'Your PDF has too many pages for free analysis.',
          details: (
            <div className="rounded-lg bg-gray-800/50 p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-400">Your PDF:</span>
                <span className="text-sm font-semibold text-red-400">
                  {pageCount || '?'} pages
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Maximum allowed:</span>
                <span className="text-sm font-semibold text-green-400">
                  3 pages
                </span>
              </div>
              <p className="mt-3 text-xs text-gray-400">
                Try selecting a shorter document or extracting the first 3 pages.
              </p>
            </div>
          ),
        };

      default:
        return {
          icon: null,
          title: 'Limit Exceeded',
          description: 'You have exceeded a usage limit.',
          details: null,
        };
    }
  };

  const content = getContent();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8 shadow-2xl border border-gray-700">
        {/* Icon */}
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-red-600">
            {content.icon}
          </div>
        </div>

        {/* Title */}
        <h2 className="mb-3 text-center text-2xl font-bold text-white">
          {content.title}
        </h2>

        {/* Description */}
        <p className="mb-6 text-center text-gray-300">{content.description}</p>

        {/* Details */}
        {content.details && <div className="mb-6">{content.details}</div>}

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={onClose}
            className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 py-3 px-4 font-semibold text-white shadow-lg transition-all hover:from-blue-600 hover:to-purple-700"
          >
            {limitType === 'daily' ? 'Got It' : 'Choose Another File'}
          </button>

          {limitType !== 'daily' && (
            <p className="text-center text-xs text-gray-400">
              Free tier limits: 2MB max file size, 3 pages max
            </p>
          )}
        </div>

        {/* Info Footer */}
        {limitType === 'daily' && (
          <div className="mt-6 rounded-lg bg-blue-500/10 border border-blue-500/20 p-3">
            <p className="text-xs text-blue-300 text-center">
              Your free analysis refreshes daily at midnight UTC. Come back
              tomorrow!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
