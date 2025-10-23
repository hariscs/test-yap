'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SplitView from '../components/SplitView';
import { Message } from '../components/ChatBox';

export default function ChatPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [initialQuestion, setInitialQuestion] = useState('');

  // Load file and initial question from sessionStorage on mount
  useEffect(() => {
    const storedFileName = sessionStorage.getItem('pdfFileName');
    const storedFileSize = sessionStorage.getItem('pdfFileSize');
    const storedFileData = sessionStorage.getItem('pdfFileData');
    const storedQuestion = sessionStorage.getItem('initialQuestion');

    if (storedFileName && storedFileSize && storedFileData) {
      // Reconstruct the File object from stored data
      const byteCharacters = atob(storedFileData);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });
      const reconstructedFile = new File([blob], storedFileName, { type: 'application/pdf' });

      setFile(reconstructedFile);

      // Send initial question if exists
      if (storedQuestion) {
        setInitialQuestion(storedQuestion);
        handleSendMessage(storedQuestion);
        sessionStorage.removeItem('initialQuestion'); // Clear after sending
      }
    } else {
      // No file found, redirect to home
      router.push('/');
    }
  }, []);

  const handleSendMessage = async (message: string) => {
    const userMessage: Message = { role: 'user', content: message };
    setMessages((prev) => [...prev, userMessage]);

    setIsLoading(true);

    try {
      const response = await fetch('/api/chatpdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          fileName: file?.name,
        }),
      });

      const data = await response.json();

      const aiMessage: Message = {
        role: 'assistant',
        content: data.response || 'Sorry, I could not process your request.',
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Sorry, an error occurred while processing your request.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackHome = () => {
    // Clear session storage
    sessionStorage.removeItem('pdfFileName');
    sessionStorage.removeItem('pdfFileSize');
    sessionStorage.removeItem('pdfFileData');
    sessionStorage.removeItem('initialQuestion');

    // Navigate to home
    router.push('/');
  };

  if (!file) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-lg font-display">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <SplitView
      file={file}
      messages={messages}
      onSendMessage={handleSendMessage}
      isLoading={isLoading}
      onBackHome={handleBackHome}
    />
  );
}
