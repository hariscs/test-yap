'use client';

import { useEffect, useState } from 'react';
import { FileText, Loader2, MessageSquare, PanelRightOpen } from 'lucide-react';
import { COLORS, GRADIENTS } from '@/lib/constants';

interface PDFViewerProps {
  file: File | null;
  showChat?: boolean;
  onToggleChat?: () => void;
}

export default function PDFViewer({ file, showChat, onToggleChat }: PDFViewerProps) {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!file) return;

    setIsLoading(true);
    // Create object URL for the PDF file
    const url = URL.createObjectURL(file);
    setPdfUrl(url);

    // Small delay to show loading state
    setTimeout(() => setIsLoading(false), 500);

    // Cleanup
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  if (!file) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full"
        style={{ backgroundColor: COLORS.gray50 }}
      >
        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${GRADIENTS.iconLight} flex items-center justify-center mb-4 shadow-lg`}>
          <FileText className="w-10 h-10 text-white" strokeWidth={2} />
        </div>
        <p className="font-display font-medium" style={{ color: COLORS.textSecondary }}>No PDF uploaded</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full"
        style={{ backgroundColor: COLORS.gray50 }}
      >
        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${GRADIENTS.iconLight} flex items-center justify-center mb-4 shadow-lg`}>
          <Loader2 className="w-10 h-10 text-white animate-spin" strokeWidth={2} />
        </div>
        <p className="font-display font-medium" style={{ color: COLORS.textPrimary }}>Loading PDF...</p>
      </div>
    );
  }

  return (
    <div
      className="h-full overflow-hidden flex flex-col"
      style={{ backgroundColor: COLORS.gray50 }}
    >
      {/* PDF Header */}
      <div
        className={`px-4 py-3 border-b bg-gradient-to-r ${GRADIENTS.bgLight}`}
        style={{ borderColor: COLORS.border }}
      >
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-purple-500" strokeWidth={2} />
          <div className="flex-1 min-w-0">
            <p className="font-display font-bold text-sm truncate" style={{ color: COLORS.textPrimary }}>
              {file.name}
            </p>
            <p className="text-xs font-inter" style={{ color: COLORS.textSecondary }}>
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          {onToggleChat && (
            <button
              onClick={onToggleChat}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg font-display font-semibold text-xs transition-all ${
                showChat
                  ? 'bg-white text-gray-600 hover:bg-gray-100 border'
                  : `bg-gradient-to-r ${GRADIENTS.primaryLight} text-white hover:scale-105 shadow-md`
              }`}
              style={{ borderColor: showChat ? COLORS.border : undefined }}
              title={showChat ? "Hide Chat" : "Show Chat"}
            >
              {showChat ? (
                <>
                  <PanelRightOpen className="w-4 h-4" strokeWidth={2} />
                  <span className="hidden sm:inline">Hide Chat</span>
                </>
              ) : (
                <>
                  <MessageSquare className="w-4 h-4" strokeWidth={2} />
                  <span className="hidden sm:inline">Show Chat</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* PDF Content */}
      <div className="flex-1 overflow-auto p-4">
        {pdfUrl && (
          <div className="h-full rounded-xl overflow-hidden shadow-lg border" style={{ borderColor: COLORS.border }}>
            <iframe
              src={pdfUrl}
              className="w-full h-full"
              style={{
                backgroundColor: COLORS.white,
              }}
              title="PDF Preview"
            />
          </div>
        )}
      </div>
    </div>
  );
}
