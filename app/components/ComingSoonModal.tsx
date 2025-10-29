'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/constants';

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
  toolName: string;
}

export default function ComingSoonModal({ isOpen, onClose, toolName }: ComingSoonModalProps) {
  const router = useRouter();
  const [progress, setProgress] = useState(0);

  const handleReadArticles = () => {
    router.push('/articles');
  };

  // Simulate building progress
  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      return;
    }

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 87) return 87;
        return prev + 1;
      });
    }, 30);

    return () => {
      clearInterval(progressInterval);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center animate-fadeIn p-4"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(8px)'
      }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 relative border border-gray-200 overflow-hidden">
          {/* Animated background effects */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(139, 92, 246, 0.15) 1px, transparent 0)',
              backgroundSize: '40px 40px',
              animation: 'backgroundMove 20s linear infinite'
            }} />
          </div>

          {/* Floating glow orbs - very subtle */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-purple-100/30 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-100/30 rounded-full blur-3xl" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors z-10 group"
            aria-label="Close"
          >
            <div className="relative p-2">
              <div className="absolute inset-0 bg-gray-200/0 group-hover:bg-gray-200 rounded-full blur-xl transition-all" />
              <svg className="w-5 h-5 relative" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </button>

          {/* Logo Icon */}
          <div className="flex justify-center mb-4 relative">
            <div className="relative">
              <Image
                src={SITE_CONFIG.logo}
                alt={SITE_CONFIG.name}
                width={80}
                height={80}
                className="rounded-2xl"
              />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 text-gray-900">
            Coming Soon!
          </h2>

          {/* Subtitle */}
          <p className="text-gray-600 text-center mb-5 text-base">
            <span className="font-semibold text-gray-900">{toolName}</span> is launching soon
          </p>

          {/* Value Proposition */}
          <div className="mb-5 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-5 border border-purple-100">
            <p className="text-gray-700 text-center mb-4 text-sm">
              <span className="font-semibold text-gray-900">Explore our free articles</span> in the meantime:
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-md bg-purple-100 border border-purple-200 flex items-center justify-center text-xs text-purple-700 flex-shrink-0">
                  ✓
                </div>
                <p className="text-gray-700 text-sm">
                  Expert guides for 11+ industries
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-md bg-purple-100 border border-purple-200 flex items-center justify-center text-xs text-purple-700 flex-shrink-0">
                  ✓
                </div>
                <p className="text-gray-700 text-sm">
                  Always free, no signup needed
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-md bg-purple-100 border border-purple-200 flex items-center justify-center text-xs text-purple-700 flex-shrink-0">
                  ✓
                </div>
                <p className="text-gray-700 text-sm">
                  More features launching soon
                </p>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-5">
            <div className="flex justify-between text-xs text-gray-600 mb-2">
              <span className="font-medium">Overall Progress</span>
              <span className="font-bold text-gray-900">{progress}%</span>
            </div>
            <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden border border-gray-200 shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-blue-600 rounded-full transition-all duration-300 ease-out relative overflow-hidden"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-shimmer" />
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-2.5 relative z-10">
            <button
              onClick={handleReadArticles}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3.5 px-6 rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg group"
            >
              <span>Explore Our Articles</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>

            <button
              onClick={onClose}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-xl transition-all border border-gray-200 hover:border-gray-300"
            >
              Maybe Later
            </button>
          </div>

          <style jsx>{`
            @keyframes backgroundMove {
              0% { transform: translate(0, 0); }
              100% { transform: translate(40px, 40px); }
            }

            @keyframes shimmer {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(100%); }
            }

            .animate-shimmer {
              animation: shimmer 2s infinite;
            }

            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }

            .animate-fadeIn {
              animation: fadeIn 0.2s ease-out;
            }
          `}</style>
        </div>
      </div>
    </div>
  );
}
