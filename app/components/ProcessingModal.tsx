'use client';

import { COLORS } from '@/lib/constants';

interface ProcessingModalProps {
  isOpen: boolean;
  stage: 'uploading' | 'processing' | 'complete';
  progress: number;
  onClose?: () => void;
}

export default function ProcessingModal({ isOpen, stage, progress, onClose }: ProcessingModalProps) {
  if (!isOpen) return null;

  const stages = {
    uploading: {
      title: 'Uploading PDF',
      description: 'Reading your document...',
    },
    processing: {
      title: 'Processing Document',
      description: 'Preparing your PDF for chat...',
    },
    complete: {
      title: 'Complete!',
      description: 'Your document is ready for questions',
    }
  };

  const currentStage = stages[stage];
  const isComplete = stage === 'complete';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(8px)'
      }}
    >
      <div
        className="w-full max-w-md rounded-2xl p-8 shadow-2xl"
        style={{
          backgroundColor: COLORS.white,
          border: `2px solid ${COLORS.primary}`
        }}
      >
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div
            className={`p-5 rounded-2xl relative ${!isComplete ? 'ai-glow' : ''}`}
            style={{ backgroundColor: COLORS.gray50 }}
          >
            {!isComplete ? (
              <svg
                className="w-12 h-12 animate-spin"
                style={{ color: COLORS.primary }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            ) : (
              <svg
                className="w-12 h-12"
                style={{ color: COLORS.accent }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            )}
          </div>
        </div>

        {/* Title */}
        <h2
          className="text-2xl font-bold text-center mb-2 flex items-center justify-center gap-2"
          style={{ color: COLORS.secondary }}
        >
          {currentStage.title}
          {stage === 'processing' && (
            <svg
              className="w-5 h-5 animate-pulse"
              style={{ color: COLORS.primary }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
              />
            </svg>
          )}
        </h2>

        {/* Description */}
        <p
          className="text-center mb-6"
          style={{ color: COLORS.textSecondary }}
        >
          {currentStage.description}
        </p>

        {/* Wave bars - Show during processing stage */}
        {stage === 'processing' && (
          <div className="flex justify-center items-end gap-1 mb-6 h-12">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="wave-bar w-1 bg-primary rounded-full"
                style={{
                  backgroundColor: COLORS.primary,
                  height: '40%',
                }}
              />
            ))}
          </div>
        )}

        {/* What AI will do - Show during processing stage */}
        {stage === 'processing' && (
          <div
            className="mb-6 p-4 rounded-xl"
            style={{
              backgroundColor: COLORS.gray50,
              border: `1px solid ${COLORS.border}`
            }}
          >
            <h3
              className="text-sm font-bold mb-3 flex items-center gap-2"
              style={{ color: COLORS.secondary }}
            >
              <svg
                className="w-4 h-4"
                style={{ color: COLORS.primary }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                />
              </svg>
              Getting your PDF ready:
            </h3>
            <ul className="text-xs space-y-2" style={{ color: COLORS.textSecondary }}>
              <li className="flex items-start gap-2">
                <span style={{ color: COLORS.accent }}>✓</span>
                <span><strong>Reading Document</strong> - Loading all pages</span>
              </li>
              <li className="flex items-start gap-2">
                <span style={{ color: COLORS.accent }}>✓</span>
                <span><strong>Preparing Preview</strong> - Rendering PDF viewer</span>
              </li>
              <li className="flex items-start gap-2">
                <span style={{ color: COLORS.accent }}>✓</span>
                <span><strong>Initializing Chat</strong> - Setting up AI interface</span>
              </li>
            </ul>
          </div>
        )}

        {/* Progress Bar */}
        {!isComplete && (
          <div className="mb-6">
            <div
              className="h-3 rounded-full overflow-hidden relative"
              style={{
                backgroundColor: COLORS.gray100,
                boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.1)'
              }}
            >
              <div
                className="h-full rounded-full transition-all duration-300 ease-out"
                style={{
                  width: `${Math.max(0, Math.min(100, progress))}%`,
                  backgroundColor: COLORS.primary,
                  boxShadow: `0 0 10px ${COLORS.primary}40`,
                }}
              />
            </div>
            <p
              className="text-sm text-center mt-2"
              style={{ color: COLORS.textSecondary }}
            >
              {Math.round(progress)}% complete
            </p>
          </div>
        )}

        {/* Complete State */}
        {isComplete && (
          <div className="text-center">
            <p
              className="text-lg font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              Ready to chat with your PDF!
            </p>
            <div className="flex justify-center gap-1">
              <div
                className="w-2 h-2 rounded-full animate-bounce"
                style={{
                  backgroundColor: COLORS.primary,
                  animationDelay: '0ms'
                }}
              />
              <div
                className="w-2 h-2 rounded-full animate-bounce"
                style={{
                  backgroundColor: COLORS.primary,
                  animationDelay: '150ms'
                }}
              />
              <div
                className="w-2 h-2 rounded-full animate-bounce"
                style={{
                  backgroundColor: COLORS.primary,
                  animationDelay: '300ms'
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
