'use client';

import { useEffect, useRef, useState } from 'react';
import { COLORS } from '@/lib/constants';

interface PDFViewerProps {
  file: File | null;
}

export default function PDFViewer({ file }: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) return;

    // Create object URL for the PDF file
    const url = URL.createObjectURL(file);
    setPdfUrl(url);

    // Cleanup
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  if (!file) {
    return (
      <div
        className="flex items-center justify-center h-full"
        style={{ backgroundColor: COLORS.gray100 }}
      >
        <p style={{ color: COLORS.textSecondary }}>No PDF uploaded</p>
      </div>
    );
  }

  return (
    <div
      className="h-full overflow-y-auto p-4"
      style={{ backgroundColor: COLORS.gray100 }}
    >
      {pdfUrl ? (
        <div className="flex flex-col items-center">
          <iframe
            src={pdfUrl}
            className="w-full min-h-screen border"
            style={{
              borderColor: COLORS.border,
              backgroundColor: COLORS.white,
            }}
            title="PDF Preview"
          />
        </div>
      ) : (
        <div className="flex items-center justify-center p-8">
          <p style={{ color: COLORS.textPrimary }}>Loading PDF...</p>
        </div>
      )}
    </div>
  );
}
