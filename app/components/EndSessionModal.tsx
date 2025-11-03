'use client';

import { AlertTriangle, X } from 'lucide-react';
import { COLORS, GRADIENTS } from '@/lib/constants';

interface EndSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
}

export default function EndSessionModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'End Session?',
  message = 'Are you sure you want to end this session? Your current chat history and PDF analysis will be lost.',
}: EndSessionModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scaleIn"
        style={{ borderColor: COLORS.border }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: COLORS.border }}>
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-red-50 rounded-xl flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-red-600" strokeWidth={2.5} />
            </div>
            <h2 className="text-xl font-semibold font-display" style={{ color: COLORS.textPrimary }}>
              {title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
            title="Close"
          >
            <X className="w-5 h-5 text-gray-500 hover:text-gray-700" strokeWidth={2.5} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <p className="text-sm font-inter leading-relaxed" style={{ color: COLORS.textSecondary }}>
            {message}
          </p>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t flex justify-end gap-3" style={{ borderColor: COLORS.border, backgroundColor: COLORS.gray50 }}>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium font-display text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-medium font-display text-white rounded-lg transition-all hover:scale-105 bg-red-600 hover:bg-red-700 shadow-md"
          >
            End Session
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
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

        .animate-scaleIn {
          animation: scaleIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
