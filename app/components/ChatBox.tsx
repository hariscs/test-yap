'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, FileText, PanelLeftOpen, Home, Lightbulb, LogOut, Copy, Check, Volume2, VolumeX, Loader2 } from 'lucide-react';
import { COLORS, GRADIENTS, SITE_CONFIG } from '@/lib/constants';
import { QnAPair } from '@/lib/types/cache';
import ShareDialog from './ShareDialog';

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
  suggestedQuestions?: QnAPair[];
  onSuggestedQuestionClick?: (question: string) => void;
  pdfSessionId?: string;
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
  pdfSessionId = '',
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

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Fetch dynamic suggestions as user types
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!pdfSessionId || input.trim().length < 3) {
        setDynamicSuggestions([]);
        setShowSuggestions(false);
        return;
      }

      try {
        const response = await fetch('/api/suggestions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            pdfSessionId,
            partialInput: input,
            limit: 5,
          }),
        });

        const data = await response.json();

        if (data.success && data.suggestions.length > 0) {
          setDynamicSuggestions(data.suggestions);
          setShowSuggestions(true);
        } else {
          setDynamicSuggestions([]);
          setShowSuggestions(false);
        }
      } catch (error) {
        // Silently handle error
      }
    };

    // Debounce the suggestion fetch
    const timeoutId = setTimeout(fetchSuggestions, 300);

    return () => clearTimeout(timeoutId);
  }, [input, pdfSessionId]);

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

  // Show initial suggested questions after summary and keep showing them
  const showInitialSuggestions = messages.length >= 1 && suggestedQuestions.length > 0;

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
                  <p className="text-sm font-inter whitespace-pre-wrap leading-relaxed">
                    {message.content}
                  </p>
                </div>

                {/* Action Buttons for Assistant Messages */}
                {message.role === 'assistant' && (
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
                  </div>
                )}
              </div>
            ))}

            {/* Initial Suggested Questions */}
            {showInitialSuggestions && !isLoading && (
              <div className="pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-4 h-4 text-yellow-500" />
                  <p className="text-sm font-semibold text-gray-700">Suggested Questions:</p>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {suggestedQuestions.map((qna, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(qna.question)}
                      className="text-left p-3 rounded-xl bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 hover:border-purple-400 hover:shadow-md transition-all text-sm text-gray-700 hover:text-purple-700 font-medium"
                    >
                      {qna.question}
                    </button>
                  ))}
                </div>
              </div>
            )}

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
        {/* Dynamic Suggestions Dropdown */}
        {showSuggestions && dynamicSuggestions.length > 0 && (
          <div className="absolute bottom-full left-4 right-4 mb-2 bg-white border border-gray-200 rounded-xl shadow-xl max-h-48 overflow-y-auto z-50">
            <div className="p-2">
              <p className="text-xs font-semibold text-gray-500 mb-2 px-2">Suggested Questions:</p>
              {dynamicSuggestions.map((qna, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(qna.question)}
                  className="w-full text-left p-2 rounded-lg hover:bg-purple-50 transition-colors text-sm text-gray-700 hover:text-purple-700"
                >
                  {qna.question}
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            ref={inputRef}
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

      {/* Share Dialog */}
      <ShareDialog isOpen={showShareDialog} onClose={handleShareAndNavigate} />
    </div>
  );
}
