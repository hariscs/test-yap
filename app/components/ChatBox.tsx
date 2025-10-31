'use client';

import { useState, useRef, useEffect } from 'react';
import { Sparkles, FileText, PanelLeftOpen, Home, Lightbulb, LogOut, Copy, Check, Volume2, VolumeX, Loader2, ArrowUp, RefreshCw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { COLORS, GRADIENTS, SITE_CONFIG } from '@/lib/constants';
import { QnAPair } from '@/lib/types/cache';
import ShareDialog from './ShareDialog';

export interface Reference {
  type: 'url' | 'image';
  url: string;
  title: string;
  description?: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  references?: Reference[];
}

interface ChatBoxProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  agentName?: string;
  showPDF?: boolean;
  onTogglePDF?: () => void;
  onBackHome?: () => void;
  suggestedQuestions?: QnAPair[];
  onSuggestedQuestionClick?: (question: string) => void;
  pdfSessionId?: string;
  streamingMessageIndex?: number | null;
  onRegenerateResponse?: (messageIndex: number) => void;
}

export default function ChatBox({
  messages,
  onSendMessage,
  isLoading,
  agentName = `${SITE_CONFIG.name} AI`,
  showPDF,
  onTogglePDF,
  onBackHome,
  suggestedQuestions = [],
  onSuggestedQuestionClick,
  streamingMessageIndex = null,
  pdfSessionId = '',
  onRegenerateResponse,
}: ChatBoxProps) {
  const [input, setInput] = useState('');
  const [dynamicSuggestions, setDynamicSuggestions] = useState<QnAPair[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [copiedMessageIndex, setCopiedMessageIndex] = useState<number | null>(null);
  const [readingMessageIndex, setReadingMessageIndex] = useState<number | null>(null);
  const [loadingAudioIndex, setLoadingAudioIndex] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const speechSynthesisRef = useRef<SpeechSynthesisUtterance | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom helper function
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Auto-scroll during streaming (except for initial message)
  useEffect(() => {
    // Don't auto-scroll for the very first message (initial analysis)
    if (messages.length <= 1) {
      return;
    }

    // Auto-scroll for all subsequent messages
    // This will scroll both during streaming and when it ends
    scrollToBottom();
  }, [messages, messages.length]);

  // Show suggestions when user types
  useEffect(() => {
    if (!input.trim()) {
      // No input - hide suggestions
      setDynamicSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    // If user types "/" first, show ALL suggestions
    if (input === '/') {
      setDynamicSuggestions(suggestedQuestions);
      setShowSuggestions(suggestedQuestions.length > 0);
      return;
    }

    // Filter suggested questions based on user input (with or without /)
    const searchTerm = input.startsWith('/') ? input.slice(1).toLowerCase() : input.toLowerCase();
    const filtered = suggestedQuestions.filter(qna =>
      qna.question.toLowerCase().includes(searchTerm)
    );

    setDynamicSuggestions(filtered);
    setShowSuggestions(filtered.length > 0);
  }, [input, suggestedQuestions]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      // Stop any ongoing speech when sending a new message
      window.speechSynthesis.cancel();
      setReadingMessageIndex(null);
      setLoadingAudioIndex(null);

      onSendMessage(input);
      setInput('');
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (question: string) => {
    // Stop any ongoing speech when clicking suggested question
    window.speechSynthesis.cancel();
    setReadingMessageIndex(null);
    setLoadingAudioIndex(null);

    setInput('');
    setShowSuggestions(false);
    if (onSuggestedQuestionClick) {
      onSuggestedQuestionClick(question);
    } else {
      onSendMessage(question);
    }
  };

  const handleHomeClick = () => {
    setShowShareDialog(true);
  };

  const handleEndSession = () => {
    setShowShareDialog(true);
  };

  const handleShareDialogClose = () => {
    setShowShareDialog(false);
  };

  const handleShareAndNavigate = () => {
    setShowShareDialog(false);
    if (onBackHome) {
      onBackHome();
    }
  };

  const handleCopyMessage = async (content: string, index: number) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedMessageIndex(index);
      setTimeout(() => setCopiedMessageIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleReadAloud = (content: string, index: number) => {
    // Stop current speech if reading the same message
    if (readingMessageIndex === index && speechSynthesisRef.current) {
      window.speechSynthesis.cancel();
      setReadingMessageIndex(null);
      setLoadingAudioIndex(null);
      return;
    }

    // Stop any ongoing speech
    window.speechSynthesis.cancel();
    setLoadingAudioIndex(index);

    // Create new speech utterance
    const utterance = new SpeechSynthesisUtterance(content);
    utterance.rate = 0.95; // Slightly slower for better clarity
    utterance.pitch = 1.1; // Slightly higher pitch for female voice
    utterance.volume = 1.0;

    // Try to get a female voice
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(voice =>
      voice.name.includes('Female') ||
      voice.name.includes('Samantha') ||
      voice.name.includes('Victoria') ||
      voice.name.includes('Karen') ||
      voice.name.includes('Moira') ||
      voice.name.includes('Fiona') ||
      voice.name.includes('Google US English') && voice.name.includes('Female')
    );

    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }

    utterance.onstart = () => {
      setLoadingAudioIndex(null);
      setReadingMessageIndex(index);
    };

    utterance.onend = () => {
      setReadingMessageIndex(null);
      setLoadingAudioIndex(null);
    };

    utterance.onerror = () => {
      setReadingMessageIndex(null);
      setLoadingAudioIndex(null);
    };

    speechSynthesisRef.current = utterance;

    // Speak with a small delay to ensure voices are loaded
    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 100);
  };

  // Cleanup speech synthesis on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  // Handle ESC key to close suggestions
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showSuggestions) {
        setShowSuggestions(false);
        setInput('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showSuggestions]);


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
                title={showPDF ? 'Hide PDF' : 'Show PDF'}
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
              <>
                <button
                  onClick={handleHomeClick}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg font-display font-semibold text-xs transition-all bg-gradient-to-r ${GRADIENTS.primaryLight} text-white hover:scale-105 shadow-md`}
                  title="Back to Home"
                >
                  <Home className="w-4 h-4" strokeWidth={2} />
                  <span className="hidden sm:inline">Home</span>
                </button>
                <button
                  onClick={handleEndSession}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg font-display font-semibold text-xs transition-all bg-gray-600 hover:bg-gray-700 text-white hover:scale-105 shadow-md"
                  title="End Session"
                >
                  <LogOut className="w-4 h-4" strokeWidth={2} />
                  <span className="hidden sm:inline">End Session</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4">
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
                className={`flex flex-col ${message.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-md ${
                    message.role === 'user'
                      ? `bg-gradient-to-r ${GRADIENTS.primaryLight}`
                      : 'bg-white border'
                  }`}
                  style={{
                    color: message.role === 'user' ? COLORS.white : COLORS.textPrimary,
                    borderColor: message.role === 'assistant' ? COLORS.border : undefined,
                  }}
                >
                  <p className="text-xs font-display font-bold mb-1.5 opacity-90">
                    {message.role === 'user' ? 'You' : agentName}
                  </p>
                  {message.role === 'assistant' ? (
                    <div className="prose prose-sm max-w-none">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <p className="text-sm font-inter whitespace-pre-wrap leading-relaxed">
                      {message.content}
                    </p>
                  )}

                  {/* References section - Only for assistant messages with references */}
                  {message.role === 'assistant' && streamingMessageIndex !== index && message.references && message.references.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-1.5 mb-2.5">
                        <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                        <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Sources</p>
                      </div>
                      <div className="space-y-1.5">
                        {message.references.map((ref, refIndex) => (
                          <a
                            key={refIndex}
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2.5 p-2.5 rounded-lg bg-gray-50 hover:bg-purple-50 border border-gray-200 hover:border-purple-300 transition-all group"
                          >
                            {ref.type === 'image' ? (
                              <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 bg-blue-100 group-hover:bg-blue-200 transition-colors">
                                <svg className="w-3 h-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                              </div>
                            ) : (
                              <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 bg-purple-100 group-hover:bg-purple-200 transition-colors">
                                <svg className="w-3 h-3 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                </svg>
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-gray-800 group-hover:text-purple-700 transition-colors line-clamp-1">
                                {ref.title}
                              </p>
                              {ref.description && (
                                <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                                  {ref.description}
                                </p>
                              )}
                            </div>
                            <svg className="w-3.5 h-3.5 text-gray-400 group-hover:text-purple-500 flex-shrink-0 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons for Assistant Messages - Only show when not streaming */}
                {message.role === 'assistant' && streamingMessageIndex !== index && (
                  <div className="flex items-center gap-1 mt-1 ml-2">
                    <button
                      onClick={() => handleCopyMessage(message.content, index)}
                      className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                      title="Copy response"
                    >
                      {copiedMessageIndex === index ? (
                        <Check className="w-3.5 h-3.5 text-green-600" strokeWidth={2} />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-gray-600" strokeWidth={2} />
                      )}
                    </button>
                    <button
                      onClick={() => handleReadAloud(message.content, index)}
                      className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                      title={readingMessageIndex === index ? 'Stop reading' : loadingAudioIndex === index ? 'Loading...' : 'Read aloud'}
                      disabled={loadingAudioIndex === index}
                    >
                      {loadingAudioIndex === index ? (
                        <Loader2 className="w-3.5 h-3.5 text-purple-600 animate-spin" strokeWidth={2} />
                      ) : readingMessageIndex === index ? (
                        <VolumeX className="w-3.5 h-3.5 text-purple-600" strokeWidth={2} />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5 text-gray-600" strokeWidth={2} />
                      )}
                    </button>
                    {onRegenerateResponse && (
                      <button
                        onClick={() => onRegenerateResponse(index)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                        title="Regenerate response"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-gray-600" strokeWidth={2} />
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-md bg-gradient-to-r ${GRADIENTS.bgLight} border`}
                  style={{ borderColor: COLORS.border }}
                >
                  <p
                    className="text-xs font-display font-bold mb-2 opacity-90"
                    style={{ color: COLORS.textPrimary }}
                  >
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
        className={`p-4 border-t bg-gradient-to-r ${GRADIENTS.bgLight} relative`}
        style={{
          borderColor: COLORS.border,
        }}
      >
        {/* Dynamic Suggestions Dropdown - Shows when user types */}
        {showSuggestions && dynamicSuggestions.length > 0 && (
          <div className="absolute bottom-full left-0 right-0 mb-1 bg-white border border-gray-300 rounded-t-xl shadow-lg max-h-80 overflow-y-auto z-50">
            <div className="p-2.5">
              <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-200">
                <Lightbulb className="w-3.5 h-3.5 text-purple-600" />
                <p className="text-xs text-gray-600">
                  Suggested Questions {dynamicSuggestions.length > 0 && `(${dynamicSuggestions.length})`}
                </p>
                <p className="text-xs text-gray-400 ml-auto">ESC to close</p>
              </div>
              <div className="space-y-1">
                {dynamicSuggestions.map((qna, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestionClick(qna.question)}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-purple-50 border border-transparent hover:border-purple-200 transition-all text-sm text-gray-700 hover:text-purple-700"
                  >
                    {qna.question}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Helpful hint banner - Only show when suggestions are available and not already showing */}
        {suggestedQuestions.length > 0 && !showSuggestions && (
          <div className="mb-3 flex items-center justify-center gap-2 text-xs text-gray-500 bg-purple-50/50 border border-purple-200 rounded-lg px-3 py-2">
            <Lightbulb className="w-3.5 h-3.5 text-purple-600" />
            <p>
              <span className="font-medium text-gray-700">Tip:</span> Type <kbd className="px-1.5 py-0.5 bg-white border border-gray-300 rounded text-purple-700 font-mono text-xs mx-1">/</kbd> to see all suggested questions, or start typing to filter
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="input-field flex-1 font-inter rounded-xl"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className={`w-11 h-11 rounded-full font-display font-bold text-white transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center hover:scale-110 active:scale-95 ${
              input.trim() && !isLoading
                ? 'bg-purple-600'
                : 'bg-gray-300'
            }`}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" strokeWidth={2} />
            ) : (
              <ArrowUp className="w-5 h-5" strokeWidth={2} />
            )}
          </button>
        </form>
      </div>

      {/* Share Dialog */}
      <ShareDialog isOpen={showShareDialog} onClose={handleShareAndNavigate} />
    </div>
  );
}
