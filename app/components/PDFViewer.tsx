'use client';

import { useEffect, useState, useRef } from 'react';
import { FileText, Loader2, MessageSquare, PanelRightOpen, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize2, Quote, Sparkles } from 'lucide-react';
import dynamic from 'next/dynamic';
import { COLORS, GRADIENTS } from '@/lib/constants';

// Import react-pdf styles
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Dynamically import react-pdf to avoid SSR issues with DOMMatrix
const Document = dynamic(
  () => import('react-pdf').then((mod) => {
    // Configure PDF.js worker inside the dynamic import
    mod.pdfjs.GlobalWorkerOptions.workerSrc = new URL(
      'pdfjs-dist/build/pdf.worker.min.mjs',
      import.meta.url,
    ).toString();
    return mod.Document;
  }),
  { ssr: false }
);

const Page = dynamic(
  () => import('react-pdf').then((mod) => mod.Page),
  { ssr: false }
);

interface PDFViewerProps {
  file: File | null;
  showChat?: boolean;
  onToggleChat?: () => void;
  agentName?: string;
  onAskAboutSelection?: (text: string) => void;
}

export default function PDFViewer({ file, showChat, onToggleChat, agentName = 'YapPDF AI', onAskAboutSelection }: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(0.5);
  const [error, setError] = useState<string | null>(null);
  const [selectedText, setSelectedText] = useState<string>('');
  const [popupPosition, setPopupPosition] = useState<{ x: number; y: number } | null>(null);
  const pdfContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (file) {
      setPageNumber(1);
      setScale(0.5);
      setError(null);
    }
  }, [file]);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setError(null);
  };

  const onDocumentLoadError = (error: Error) => {
    console.error('Error loading PDF:', error);
    setError('Failed to load PDF. Please try another file.');
  };

  const goToPrevPage = () => {
    setPageNumber((prev) => Math.max(prev - 1, 1));
  };

  const goToNextPage = () => {
    setPageNumber((prev) => Math.min(prev + 1, numPages));
  };

  const handleZoomChange = (newScale: number) => {
    if (!pdfContainerRef.current) {
      setScale(newScale);
      return;
    }

    const container = pdfContainerRef.current;
    const oldScale = scale;

    // Get current scroll position and container size
    const scrollLeft = container.scrollLeft;
    const scrollTop = container.scrollTop;
    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;

    // Calculate the center point of the current viewport
    const centerX = scrollLeft + containerWidth / 2;
    const centerY = scrollTop + containerHeight / 2;

    // Calculate the ratio
    const scaleRatio = newScale / oldScale;

    setScale(newScale);

    // After scale change, adjust scroll to maintain center point
    setTimeout(() => {
      if (pdfContainerRef.current) {
        const newCenterX = centerX * scaleRatio;
        const newCenterY = centerY * scaleRatio;

        pdfContainerRef.current.scrollLeft = newCenterX - containerWidth / 2;
        pdfContainerRef.current.scrollTop = newCenterY - containerHeight / 2;
      }
    }, 0);
  };

  const zoomIn = () => {
    const newScale = Math.min(scale + 0.25, 3.0);
    handleZoomChange(newScale);
  };

  const zoomOut = () => {
    const newScale = Math.max(scale - 0.25, 0.5);
    handleZoomChange(newScale);
  };

  const fitToWidth = () => {
    handleZoomChange(1.0);
  };

  // Handle text selection in PDF
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handleMouseUp = (e: MouseEvent) => {
      // Only process if mouse up is within PDF container
      if (!pdfContainerRef.current?.contains(e.target as Node)) {
        return;
      }

      // Wait longer for selection to complete smoothly
      setTimeout(() => {
        try {
          // Check if getSelection is available (can be undefined on some iOS browsers)
          if (typeof window === 'undefined' || !window.getSelection) {
            return;
          }

          const selection = window.getSelection();
          const text = selection?.toString().trim();

          if (text && text.length > 0 && selection && selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            const rect = range?.getBoundingClientRect();

            if (rect && pdfContainerRef.current) {
              const containerRect = pdfContainerRef.current.getBoundingClientRect();
              const scrollTop = pdfContainerRef.current.scrollTop;

              setSelectedText(text);
              setPopupPosition({
                x: rect.left + rect.width / 2 - containerRect.left,
                y: rect.bottom - containerRect.top + scrollTop + 10,
              });
            }
          } else {
            // Clear popup if no text selected
            setPopupPosition(null);
            setSelectedText('');
          }
        } catch (e) {
          // Selection API can throw on iOS in certain scenarios
          console.warn('Selection handling error:', e);
          setPopupPosition(null);
          setSelectedText('');
        }
      }, 300);
    };

    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const handleAskAboutSelection = () => {
    if (selectedText && onAskAboutSelection) {
      onAskAboutSelection(selectedText);
      // Clear selection and popup
      setPopupPosition(null);
      setSelectedText('');
      try {
        if (typeof window !== 'undefined' && window.getSelection) {
          window.getSelection()?.removeAllRanges();
        }
      } catch (e) {
        // Ignore errors when clearing selection on iOS
      }
    }
  };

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

  if (error) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full"
        style={{ backgroundColor: COLORS.gray50 }}
      >
        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${GRADIENTS.iconLight} flex items-center justify-center mb-4 shadow-lg`}>
          <FileText className="w-10 h-10 text-white" strokeWidth={2} />
        </div>
        <p className="font-display font-medium text-red-600 mb-2">{error}</p>
        <p className="text-sm font-inter" style={{ color: COLORS.textSecondary }}>Please try uploading a different PDF file</p>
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
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-gray-400" strokeWidth={2} />
          <div className="flex-1 min-w-0">
            <p className="font-display font-semibold text-sm truncate" style={{ color: COLORS.textPrimary }}>
              {file.name}
            </p>
            <p className="text-xs font-inter" style={{ color: COLORS.textSecondary }}>
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          {onToggleChat && (
            <button
              onClick={onToggleChat}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg font-display font-semibold text-xs transition-all ${showChat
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

      {/* PDF Controls */}
      {numPages > 0 && (
        <div
          className="px-4 py-2 border-b bg-white flex items-center justify-between gap-2"
          style={{ borderColor: COLORS.border }}
        >
          {/* Navigation Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={goToPrevPage}
              disabled={pageNumber <= 1}
              className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="Previous page"
            >
              <ChevronLeft className="w-4 h-4" style={{ color: COLORS.textPrimary }} strokeWidth={2} />
            </button>
            <span className="text-sm font-inter whitespace-nowrap" style={{ color: COLORS.textPrimary }}>
              Page {pageNumber} of {numPages}
            </span>
            <button
              onClick={goToNextPage}
              disabled={pageNumber >= numPages}
              className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="Next page"
            >
              <ChevronRight className="w-4 h-4" style={{ color: COLORS.textPrimary }} strokeWidth={2} />
            </button>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={zoomOut}
              disabled={scale <= 0.5}
              className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="Zoom out"
            >
              <ZoomOut className="w-4 h-4" style={{ color: COLORS.textPrimary }} strokeWidth={2} />
            </button>
            <select
              value={Math.round(scale * 100)}
              onChange={(e) => handleZoomChange(parseInt(e.target.value) / 100)}
              className="text-sm font-inter border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-purple-500"
              style={{ color: COLORS.textPrimary }}
            >
              <option value="50">50%</option>
              <option value="75">75%</option>
              <option value="100">100%</option>
              <option value="125">125%</option>
              <option value="150">150%</option>
              <option value="175">175%</option>
              <option value="200">200%</option>
              <option value="250">250%</option>
              <option value="300">300%</option>
            </select>
            <button
              onClick={zoomIn}
              disabled={scale >= 3.0}
              className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="Zoom in"
            >
              <ZoomIn className="w-4 h-4" style={{ color: COLORS.textPrimary }} strokeWidth={2} />
            </button>
            <button
              onClick={fitToWidth}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              title="Reset zoom (100%)"
            >
              <Maximize2 className="w-4 h-4" style={{ color: COLORS.textPrimary }} strokeWidth={2} />
            </button>
          </div>
        </div>
      )}

      {/* PDF Content */}
      <div ref={pdfContainerRef} className="flex-1 overflow-auto p-4 relative">
        <div className="inline-block min-w-full">
          <div className="flex justify-center">
            <Document
              file={file}
              onLoadSuccess={onDocumentLoadSuccess}
              onLoadError={onDocumentLoadError}
              loading={
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="w-10 h-10 text-purple-600 animate-spin mb-3" strokeWidth={2} />
                  <p className="font-display font-medium" style={{ color: COLORS.textPrimary }}>Loading PDF...</p>
                </div>
              }
            >
              <div className="shadow-lg rounded-xl overflow-hidden border inline-block" style={{ borderColor: COLORS.border }}>
                <Page
                  pageNumber={pageNumber}
                  scale={scale}
                  renderTextLayer={true}
                  renderAnnotationLayer={true}
                  loading={
                    <div className="flex items-center justify-center bg-white" style={{ minHeight: '600px' }}>
                      <Loader2 className="w-8 h-8 text-purple-600 animate-spin" strokeWidth={2} />
                    </div>
                  }
                />
              </div>
            </Document>
          </div>
        </div>

        {/* Text Selection Popup */}
        {popupPosition && selectedText && (
          <div
            className="selection-popup absolute z-50"
            style={{
              left: `${popupPosition.x}px`,
              top: `${popupPosition.y}px`,
              transform: 'translateX(-50%)',
            }}
          >
            <button
              onClick={handleAskAboutSelection}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors text-xs font-inter text-gray-700 shadow-lg border border-gray-200"
              title={`Ask ${agentName} about this selection`}
            >
              <Sparkles className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Ask {agentName}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
