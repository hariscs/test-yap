'use client';

import PDFViewer from './PDFViewer';
import ChatBox, { Message } from './ChatBox';

interface SplitViewProps {
  file: File | null;
  messages: Message[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export default function SplitView({
  file,
  messages,
  onSendMessage,
  isLoading,
}: SplitViewProps) {
  return (
    <div className="flex h-screen w-full">
      {/* Left Panel - PDF Viewer */}
      <div className="w-1/2 h-full border-r border-gray-300">
        <PDFViewer file={file} />
      </div>

      {/* Right Panel - Chat */}
      <div className="w-1/2 h-full">
        <ChatBox
          messages={messages}
          onSendMessage={onSendMessage}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
