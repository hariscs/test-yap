'use client';

import { useState } from 'react';
import { PanelLeftClose, PanelRightClose, FileText, MessageSquare } from 'lucide-react';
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
  const [showPDF, setShowPDF] = useState(true);
  const [showChat, setShowChat] = useState(true);
  const [selectedPDFText, setSelectedPDFText] = useState<string | null>(null);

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

  return (
    <div className="flex flex-col md:flex-row h-screen w-full relative" style={{ backgroundColor: COLORS.background }}>
      {/* Left Panel - PDF Viewer */}
      <div
        className={`relative transition-all duration-300 border-r md:border-r md:border-b-0 border-b ${showPDF
            ? showChat
              ? 'w-full md:w-1/2 h-1/2 md:h-full'
              : 'w-full h-full'
            : 'w-0 h-0'
          } overflow-hidden`}
        style={{ borderColor: COLORS.border }}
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

      {/* Right Panel - Chat */}
      <div
        className={`relative transition-all duration-300 ${showChat
            ? showPDF
              ? 'w-full md:w-1/2 h-1/2 md:h-full'
              : 'w-full h-full'
            : 'w-0 h-0'
          } overflow-hidden`}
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
