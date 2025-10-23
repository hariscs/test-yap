'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, FileText, PanelLeftOpen, Home } from 'lucide-react';
import { COLORS, GRADIENTS, SITE_CONFIG } from '@/lib/constants';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatBoxProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  agentName?: string;
  showPDF?: boolean;
  onTogglePDF?: () => void;
  onBackHome?: () => void;
}

export default function ChatBox({ messages, onSendMessage, isLoading, agentName = `${SITE_CONFIG.name} AI`, showPDF, onTogglePDF, onBackHome }: ChatBoxProps) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: COLORS.white }}>
      {/* Chat Header */}
      <div
        className={`p-4 border-b bg-gradient-to-r ${GRADIENTS.bgLight}`}
        style={{
          borderColor: COLORS.border,
        }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="w-5 h-5 text-purple-500" strokeWidth={2} />
          <div className="flex-1">
            <h2 className="text-xl font-display font-bold" style={{ color: COLORS.textPrimary }}>
              {agentName}
            </h2>
            <p className="text-sm font-inter" style={{ color: COLORS.textSecondary }}>
              Ask me anything about your PDF
            </p>
          </div>
          <div className="flex items-center gap-2">
            {onTogglePDF && (
              <button
                onClick={onTogglePDF}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg font-display font-semibold text-xs transition-all ${
                  showPDF
                    ? 'bg-white text-gray-600 hover:bg-gray-100 border'
                    : `bg-gradient-to-r ${GRADIENTS.primaryLight} text-white hover:scale-105 shadow-md`
                }`}
                style={{ borderColor: showPDF ? COLORS.border : undefined }}
                title={showPDF ? "Hide PDF" : "Show PDF"}
              >
                {showPDF ? (
                  <>
                    <PanelLeftOpen className="w-4 h-4" strokeWidth={2} />
                    <span className="hidden sm:inline">Hide PDF</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" strokeWidth={2} />
                    <span className="hidden sm:inline">Show PDF</span>
                  </>
                )}
              </button>
            )}
            {onBackHome && (
              <button
                onClick={onBackHome}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg font-display font-semibold text-xs transition-all bg-gradient-to-r ${GRADIENTS.primaryLight} text-white hover:scale-105 shadow-md`}
                title="Back to Home"
              >
                <Home className="w-4 h-4" strokeWidth={2} />
                <span className="hidden sm:inline">Home</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center" style={{ color: COLORS.textSecondary }}>
              <svg
                className="w-16 h-16 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                style={{ color: COLORS.gray300 }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              <p className="text-lg font-medium">Start a conversation</p>
              <p className="text-sm mt-2">Ask questions about your PDF document</p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-md ${
                    message.role === 'user'
                      ? `bg-gradient-to-r ${GRADIENTS.primaryLight}`
                      : 'bg-white border'
                  }`}
                  style={{
                    color:
                      message.role === 'user' ? COLORS.white : COLORS.textPrimary,
                    borderColor: message.role === 'assistant' ? COLORS.border : undefined,
                  }}
                >
                  <p className="text-xs font-display font-bold mb-1.5 opacity-90">
                    {message.role === 'user' ? 'You' : agentName}
                  </p>
                  <p className="text-sm font-inter whitespace-pre-wrap leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-md bg-gradient-to-r ${GRADIENTS.bgLight} border`}
                  style={{ borderColor: COLORS.border }}
                >
                  <p className="text-xs font-display font-bold mb-2 opacity-90" style={{ color: COLORS.textPrimary }}>
                    {agentName}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Sparkles className="w-4 h-4 text-purple-500 animate-pulse" strokeWidth={2} />
                    </div>
                    <p className="text-sm font-inter italic" style={{ color: COLORS.textSecondary }}>
                      Thinking...
                    </p>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Form */}
      <div
        className={`p-4 border-t bg-gradient-to-r ${GRADIENTS.bgLight}`}
        style={{
          borderColor: COLORS.border,
        }}
      >
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask something about this PDF..."
            className="input-field flex-1 font-inter rounded-xl"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className={`px-6 py-3 rounded-xl font-display font-bold text-white bg-gradient-to-r ${GRADIENTS.primaryLight} hover:${GRADIENTS.primaryDark} transition-all hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2`}
          >
            {isLoading ? (
              <>
                <Sparkles className="w-5 h-5 animate-pulse" strokeWidth={2} />
                <span>Thinking...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" strokeWidth={2} />
                <span>Send</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
