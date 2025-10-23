'use client';

import { useState, useRef, useEffect } from 'react';
import { COLORS, SITE_CONFIG } from '@/lib/constants';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatBoxProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export default function ChatBox({ messages, onSendMessage, isLoading }: ChatBoxProps) {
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
        className="p-4 border-b"
        style={{
          borderColor: COLORS.border,
          backgroundColor: COLORS.gray50,
        }}
      >
        <h2 className="text-xl font-semibold" style={{ color: COLORS.textPrimary }}>
          {SITE_CONFIG.name} AI
        </h2>
        <p className="text-sm" style={{ color: COLORS.textSecondary }}>
          Ask me anything about your PDF
        </p>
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
                  className="max-w-[80%] rounded-lg px-4 py-2"
                  style={{
                    backgroundColor:
                      message.role === 'user' ? COLORS.primary : COLORS.gray100,
                    color:
                      message.role === 'user' ? COLORS.white : COLORS.textPrimary,
                  }}
                >
                  <p className="text-sm font-semibold mb-1">
                    {message.role === 'user' ? 'You' : SITE_CONFIG.name + ' AI'}
                  </p>
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div
                  className="max-w-[80%] rounded-lg px-4 py-2"
                  style={{ backgroundColor: COLORS.gray100 }}
                >
                  <p
                    className="text-sm font-semibold mb-1"
                    style={{ color: COLORS.textPrimary }}
                  >
                    {SITE_CONFIG.name} AI
                  </p>
                  <div className="flex space-x-2">
                    <div
                      className="w-2 h-2 rounded-full animate-bounce"
                      style={{ backgroundColor: COLORS.gray400 }}
                    />
                    <div
                      className="w-2 h-2 rounded-full animate-bounce animate-delay-100"
                      style={{ backgroundColor: COLORS.gray400 }}
                    />
                    <div
                      className="w-2 h-2 rounded-full animate-bounce animate-delay-200"
                      style={{ backgroundColor: COLORS.gray400 }}
                    />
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
        className="p-4 border-t"
        style={{
          borderColor: COLORS.border,
          backgroundColor: COLORS.gray50,
        }}
      >
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask something about this PDF..."
            className="input-field flex-1"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="btn-primary"
          >
            {isLoading ? 'Thinking...' : 'Yap'}
          </button>
        </form>
      </div>
    </div>
  );
}
