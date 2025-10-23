'use client';

import { useState } from 'react';
import UploadBox from './components/UploadBox';
import SplitView from './components/SplitView';
import ToolCard from './components/ToolCard';
import ProcessingModal from './components/ProcessingModal';
import { Message } from './components/ChatBox';
import { SITE_CONFIG, TOOL_TYPES, COLORS } from '@/lib/constants';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [initialQuestion, setInitialQuestion] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalStage, setModalStage] = useState<'uploading' | 'processing' | 'complete'>('uploading');
  const [modalProgress, setModalProgress] = useState(0);

  const handleFileUpload = async (uploadedFile: File) => {
    setFile(uploadedFile);
    setShowChat(false);
    setMessages([]);
    setInitialQuestion('');

    // Show modal and animate through stages
    setShowModal(true);
    setModalStage('uploading');
    setModalProgress(0);

    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setModalProgress(i);
    }

    // Move to processing stage
    setModalStage('processing');
    setModalProgress(0);

    // Simulate processing progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setModalProgress(i);
    }

    // Complete
    setModalStage('complete');
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Hide modal
    setShowModal(false);
  };

  const handleStartChat = () => {
    if (!file || !initialQuestion.trim()) {
      alert('Please enter a question');
      return;
    }

    setShowChat(true);
    handleSendMessage(initialQuestion);
  };

  const handleSendMessage = async (message: string) => {
    const userMessage: Message = { role: 'user', content: message };
    setMessages((prev) => [...prev, userMessage]);

    setIsLoading(true);

    try {
      // Placeholder API call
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

  if (showChat && file) {
    return (
      <SplitView
        file={file}
        messages={messages}
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
      />
    );
  }

  const tools = Object.values(TOOL_TYPES);

  return (
    <main
      className="min-h-screen pt-16"
      style={{ backgroundColor: COLORS.background }}
    >
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Logo and Tagline */}
          <div className="text-center mb-12">
            <h1
              className="text-5xl md:text-6xl font-bold mb-4"
              style={{ color: COLORS.textPrimary }}
            >
              {SITE_CONFIG.name}
            </h1>
            <p
              className="text-xl md:text-2xl mb-6"
              style={{ color: COLORS.textSecondary }}
            >
              {SITE_CONFIG.tagline}
            </p>
            <p
              className="text-base md:text-lg max-w-2xl mx-auto"
              style={{ color: COLORS.textSecondary }}
            >
              {SITE_CONFIG.description}
            </p>
          </div>

          {/* Upload Box */}
          <div
            className="rounded-xl shadow-lg p-8 mb-6"
            style={{ backgroundColor: COLORS.white }}
          >
            <UploadBox onFileUpload={handleFileUpload} />

            {file && !showModal && (
              <div className="mt-6">
                <p
                  className="text-sm mb-4 text-center font-medium"
                  style={{ color: COLORS.accent }}
                >
                  ✓ PDF loaded: {file.name}
                </p>
              </div>
            )}
          </div>

          {/* Question Input - Shows after modal is done */}
          {file && !showChat && !showModal && (
            <div
              className="rounded-xl shadow-lg p-6 animate-fade-in"
              style={{ backgroundColor: COLORS.white }}
            >
              <label
                htmlFor="question"
                className="block text-base font-medium mb-3"
                style={{ color: COLORS.textPrimary }}
              >
                Ask something about this PDF...
              </label>
              <textarea
                id="question"
                value={initialQuestion}
                onChange={(e) => setInitialQuestion(e.target.value)}
                placeholder="E.g., Summarize this document, What are the main points?, etc."
                className="input-field resize-none"
                rows={4}
              />
              <button
                onClick={handleStartChat}
                disabled={!initialQuestion.trim()}
                className="btn-primary mt-4 w-full text-lg"
              >
                Yap
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Tools Grid Section */}
      <section
        id="tools"
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: COLORS.gray50 }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: COLORS.secondary }}
            >
              AI-Powered PDF Tools
            </h2>
            <p
              className="text-lg max-w-2xl mx-auto"
              style={{ color: COLORS.textSecondary }}
            >
              Choose from our specialized tools designed for specific document types
              and tasks
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <ToolCard
                key={tool.subdomain}
                name={tool.name}
                description={tool.description}
                url={tool.url}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div
          className="max-w-4xl mx-auto text-center rounded-2xl p-12 shadow-xl"
          style={{ backgroundColor: COLORS.primary }}
        >
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: COLORS.white }}
          >
            Ready to chat with your PDFs?
          </h2>
          <p
            className="text-lg mb-8"
            style={{ color: COLORS.white, opacity: 0.9 }}
          >
            Upload any document and get instant answers powered by AI
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-8 py-4 text-lg font-semibold rounded-lg transition-colors"
            style={{
              backgroundColor: COLORS.white,
              color: COLORS.primary,
            }}
          >
            Get Started
          </button>
        </div>
      </section>

      {/* Processing Modal */}
      <ProcessingModal
        isOpen={showModal}
        stage={modalStage}
        progress={modalProgress}
      />
    </main>
  );
}
