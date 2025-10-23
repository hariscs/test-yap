'use client';

import { Loader2, CheckCircle2, Sparkles, Upload } from 'lucide-react';
import { COLORS, GRADIENTS } from '@/lib/constants';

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-lg"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
      }}
    >
      <div className="w-full max-w-md rounded-3xl p-8 shadow-2xl border backdrop-blur-sm animate-fade-in"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.98)',
          borderColor: COLORS.border,
        }}
      >
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className={`relative p-6 rounded-2xl ${!isComplete ? 'ai-glow' : ''}`}>
            {/* Gradient background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${!isComplete ? GRADIENTS.iconLight : 'from-green-400 to-emerald-400'} rounded-2xl blur-xl opacity-50`}></div>

            <div className={`relative w-16 h-16 bg-gradient-to-br ${!isComplete ? GRADIENTS.iconLight : 'from-green-500 to-emerald-500'} rounded-2xl flex items-center justify-center shadow-lg`}>
              {stage === 'uploading' && <Upload className="w-8 h-8 text-white animate-bounce" strokeWidth={2} />}
              {stage === 'processing' && <Loader2 className="w-8 h-8 text-white animate-spin" strokeWidth={2} />}
              {isComplete && <CheckCircle2 className="w-8 h-8 text-white" strokeWidth={2} />}
            </div>
          </div>
        </div>

        {/* Title */}
        <h2
          className="text-2xl font-display font-bold text-center mb-2 flex items-center justify-center gap-2"
          style={{ color: COLORS.secondary }}
        >
          {currentStage.title}
          {stage === 'processing' && (
            <Sparkles className="w-5 h-5 animate-pulse text-purple-500" strokeWidth={2} />
          )}
        </h2>

        {/* Description */}
        <p
          className="text-center mb-6 font-inter"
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
            className={`mb-6 p-4 rounded-xl bg-gradient-to-br ${GRADIENTS.bgLight} border`}
            style={{
              borderColor: COLORS.border
            }}
          >
            <h3
              className="text-sm font-display font-bold mb-3 flex items-center gap-2"
              style={{ color: COLORS.secondary }}
            >
              <Sparkles className="w-4 h-4 text-purple-500" strokeWidth={2} />
              Getting your PDF ready:
            </h3>
            <ul className="text-xs space-y-2 font-inter" style={{ color: COLORS.textSecondary }}>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" strokeWidth={2} />
                <span><strong>Reading Document</strong> - Loading all pages</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" strokeWidth={2} />
                <span><strong>Preparing Preview</strong> - Rendering PDF viewer</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" strokeWidth={2} />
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
                className={`h-full rounded-full transition-all duration-300 ease-out bg-gradient-to-r ${GRADIENTS.primaryLight}`}
                style={{
                  width: `${Math.max(0, Math.min(100, progress))}%`,
                  boxShadow: '0 0 10px rgba(147, 51, 234, 0.4)',
                }}
              />
            </div>
            <p
              className="text-sm font-display font-medium text-center mt-2"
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
              className="text-lg font-display font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              Ready to chat with your PDF!
            </p>
            <div className="flex justify-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-500 animate-pulse" strokeWidth={2} />
              <Sparkles className="w-5 h-5 text-blue-500 animate-pulse" strokeWidth={2} style={{ animationDelay: '0.3s' }} />
              <Sparkles className="w-5 h-5 text-cyan-500 animate-pulse" strokeWidth={2} style={{ animationDelay: '0.6s' }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
