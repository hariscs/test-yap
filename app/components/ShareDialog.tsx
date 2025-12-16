'use client';

import { useState } from 'react';
import { X, Share2, Link2, Check } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

interface ShareDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareDialog({ isOpen, onClose }: ShareDialogProps) {
  const [copied, setCopied] = useState(false);
  const [showHint, setShowHint] = useState(false);

  if (!isOpen) return null;

  // Prepare share content
  const shareText = `I just analyzed my PDF with ${SITE_CONFIG.name}! 📄✨

${SITE_CONFIG.name} helps you understand any document instantly with AI-powered insights.

🎯 Get instant summaries
💡 Ask unlimited questions
⚡ Save hours of reading time

Try it free: ${SITE_CONFIG.url}

Follow @YapPDF on X, LinkedIn, and Facebook for AI insights!

#AI #PDFAnalysis #Productivity #YapPDF`;

  const shareUrl = SITE_CONFIG.url;
  const encodedText = encodeURIComponent(shareText);
  const encodedUrl = encodeURIComponent(shareUrl);

  // Shorter version for LinkedIn title
  const linkedinTitle = encodeURIComponent(`I just analyzed my PDF with ${SITE_CONFIG.name}!`);
  const linkedinSummary = encodeURIComponent(`${SITE_CONFIG.name} helps you understand any document instantly with AI-powered insights. Try it free!`);

  // Social media share URLs - properly formatted with text
  const socialLinks = {
    x: `https://twitter.com/intent/tweet?text=${encodedText}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleSocialShare = async (platform: 'x' | 'linkedin' | 'facebook') => {
    // For LinkedIn and Facebook, copy text first, show hint, then open after delay
    if (platform === 'linkedin' || platform === 'facebook') {
      try {
        await navigator.clipboard.writeText(shareText);
        setShowHint(true);
        // Wait 1 second before opening so user sees the hint
        setTimeout(() => {
          if (typeof window !== 'undefined') {
            window.open(socialLinks[platform], '_blank', 'noopener,noreferrer');
          }
          // Hide hint after 3 more seconds
          setTimeout(() => setShowHint(false), 3000);
        }, 1000);
      } catch (err) {
        console.error('Failed to copy:', err);
        if (typeof window !== 'undefined') {
          window.open(socialLinks[platform], '_blank', 'noopener,noreferrer');
        }
      }
    } else {
      // X/Twitter opens immediately with pre-filled text
      if (typeof window !== 'undefined') {
        window.open(socialLinks[platform], '_blank', 'noopener,noreferrer');
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(4px)'
      }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 transition-colors z-10"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="p-6">
          {/* Icon + Title */}
          <div className="text-center mb-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 mb-3">
              <Share2 className="w-6 h-6 text-white" strokeWidth={2} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              Love {SITE_CONFIG.name}?
            </h2>
            <p className="text-sm text-gray-600">
              Share with your network and help others discover AI-powered PDF analysis
            </p>
          </div>

          {/* Helper Hint */}
          {showHint && (
            <div className="mb-3 p-3 bg-green-50 border border-green-200 rounded-lg animate-fadeIn">
              <p className="text-xs text-green-800 font-medium text-center">
                ✓ Message copied! Paste it when you share
              </p>
            </div>
          )}

          {/* Social Buttons - Compact Grid */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            <button
              onClick={() => handleSocialShare('x')}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-black hover:bg-gray-800 text-white transition-all hover:scale-105"
              title="Share on X (Twitter)"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span className="text-xs font-semibold">X</span>
            </button>

            <button
              onClick={() => handleSocialShare('linkedin')}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[#0077B5] hover:bg-[#006399] text-white transition-all hover:scale-105"
              title="Share on LinkedIn"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <span className="text-xs font-semibold">LinkedIn</span>
            </button>

            <button
              onClick={() => handleSocialShare('facebook')}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[#1877F2] hover:bg-[#0C63D4] text-white transition-all hover:scale-105"
              title="Share on Facebook"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span className="text-xs font-semibold">Facebook</span>
            </button>
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopyLink}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all border border-gray-300 mb-3"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-600" strokeWidth={2} />
                <span className="text-sm font-semibold text-green-600">Copied to clipboard!</span>
              </>
            ) : (
              <>
                <Link2 className="w-4 h-4" strokeWidth={2} />
                <span className="text-sm font-semibold">Copy share message</span>
              </>
            )}
          </button>

          {/* Skip Button */}
          <button
            onClick={onClose}
            className="w-full text-sm text-gray-500 hover:text-gray-700 transition-colors font-medium"
          >
            Skip for now
          </button>
        </div>

        <style jsx>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: scale(0.95);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          .animate-fadeIn {
            animation: fadeIn 0.2s ease-out;
          }
        `}</style>
      </div>
    </div>
  );
}
