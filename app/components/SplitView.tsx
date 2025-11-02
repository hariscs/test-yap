'use client';

import { useState, useRef, useEffect } from 'react';
import { PanelLeftClose, PanelRightClose, FileText, MessageSquare, GripVertical } from 'lucide-react';
import PDFViewer from './PDFViewer';
import ChatBox, { Message } from './ChatBox';
import { COLORS, GRADIENTS } from '@/lib/constants';
import { QnAPair } from '@/lib/types/cache';

interface SplitViewProps {
  file: File | null;
  messages: Message[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  onBackHome?: () => void;
  suggestedQuestions?: QnAPair[];
  onSuggestedQuestionClick?: (question: string) => void;
  pdfSessionId?: string;
  agentName?: string;
  streamingMessageIndex?: number | null;
  onRegenerateResponse?: (messageIndex: number) => void;
}

export default function SplitView({
  file,
  messages,
  onSendMessage,
  isLoading,
  onBackHome,
  suggestedQuestions = [],
  onSuggestedQuestionClick,
  pdfSessionId = '',
  agentName = 'Yap AI',
  streamingMessageIndex = null,
  onRegenerateResponse,
}: SplitViewProps) {
  const [selectedPDFText, setSelectedPDFText] = useState<string | null>(null);
  const [pdfWidth, setPdfWidth] = useState(30); // Percentage width for PDF panel
  const [isDragging, setIsDragging] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Detect screen size and set initial panel visibility
  const [showPDF, setShowPDF] = useState(true);
  const [showChat, setShowChat] = useState(true);

  useEffect(() => {
    const checkScreenSize = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);

      // On initial load, show only chat on mobile
      if (!desktop && showPDF && showChat) {
        setShowPDF(false);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handleAskAboutSelection = (text: string) => {
    setSelectedPDFText(text);
    // Show chat if it's hidden
    if (!showChat) {
      setShowChat(true);
    }
  };

  const handleClearSelection = () => {
    setSelectedPDFText(null);
  };

  useEffect(() => {
    const checkScreenSize = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);

      // On initial load, show only chat on mobile
      if (!desktop && showPDF && showChat) {
        setShowPDF(false);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handleAskAboutSelection = (text: string) => {
    setSelectedPDFText(text);
    // Show chat if it's hidden
    if (!showChat) {
      setShowChat(true);
    }
  };

  const handleClearSelection = () => {
    setSelectedPDFText(null);
  };

  // Handle mouse down on divider
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  // Handle mouse move during drag
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const newPdfWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;

      // Clamp between 20% and 80% to prevent panels from being too small
      const clampedWidth = Math.min(Math.max(newPdfWidth, 20), 80);
      setPdfWidth(clampedWidth);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      // Prevent text selection during drag
      document.body.style.userSelect = 'none';
      document.body.style.cursor = 'col-resize';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
    };
  }, [isDragging]);

  return (
    <div ref={containerRef} className="flex flex-col md:flex-row h-screen w-full relative" style={{ backgroundColor: COLORS.background }}>
      {/* Left Panel - PDF Viewer */}
      <div
        className={`relative ${showPDF
            ? showChat
              ? 'h-1/2 md:h-full w-full'
              : 'w-full h-full'
            : 'w-0 h-0'
          } overflow-hidden border-b md:border-b-0 md:border-r`}
        style={{
          borderColor: COLORS.border,
          ...(isDesktop && showPDF && showChat ? { width: `${pdfWidth}%` } : {}),
          transition: showPDF && showChat ? 'none' : 'all 0.3s',
        }}
      >
        <div className={`h-full ${showPDF ? 'block' : 'hidden'}`}>
          <PDFViewer
            file={file}
            showChat={showChat}
            onToggleChat={() => setShowChat(!showChat)}
            agentName={agentName}
            onAskAboutSelection={handleAskAboutSelection}
          />
        </div>
      </div>

      {/* Resizable Divider - Only show on desktop when both panels are visible */}
      {showPDF && showChat && (
        <div
          onMouseDown={handleMouseDown}
          className="hidden md:flex items-center justify-center w-1 hover:w-2 bg-gray-200 hover:bg-gray-300 cursor-col-resize transition-all relative group z-10"
          style={{
            backgroundColor: isDragging ? COLORS.primary : undefined,
          }}
        >
          {/* Grip indicator */}
          <div className="absolute inset-y-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <GripVertical className="w-4 h-4 text-gray-600" strokeWidth={2} />
          </div>
        </div>
      )}

      {/* Right Panel - Chat */}
      <div
        className={`relative overflow-hidden ${showChat
            ? showPDF
              ? 'h-1/2 md:h-full w-full'
              : 'w-full h-full'
            : 'w-0 h-0'
          }`}
        style={{
          ...(isDesktop && showPDF && showChat ? { width: `${100 - pdfWidth}%` } : {}),
          transition: showPDF && showChat ? 'none' : 'all 0.3s',
        }}
      >
        <div className={`h-full ${showChat ? 'block' : 'hidden'}`}>
          <ChatBox
            messages={messages}
            onSendMessage={onSendMessage}
            isLoading={isLoading}
            agentName={agentName}
            showPDF={showPDF}
            onTogglePDF={() => setShowPDF(!showPDF)}
            onBackHome={onBackHome}
            suggestedQuestions={suggestedQuestions}
            onSuggestedQuestionClick={onSuggestedQuestionClick}
            pdfSessionId={pdfSessionId}
            streamingMessageIndex={streamingMessageIndex}
            selectedPDFText={selectedPDFText}
            onClearPDFSelection={handleClearSelection}
          />
        </div>
      </div>

      {/* Empty State - Both Hidden */}
      {!showPDF && !showChat && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${GRADIENTS.iconLight} flex items-center justify-center mb-4 mx-auto shadow-lg`}>
              <FileText className="w-10 h-10 text-white" strokeWidth={2} />
            </div>
            <p className="font-display font-bold text-lg mb-2" style={{ color: COLORS.textPrimary }}>
              No panels visible
            </p>
            <p className="font-inter text-sm" style={{ color: COLORS.textSecondary }}>
              Use the controls above to show PDF or Chat
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
