'use client';

import { useState, useRef, useEffect } from 'react';
import { Sparkles, FileText, PanelLeftOpen, Home, Lightbulb, LogOut, Copy, Check, Volume2, VolumeX, Loader2, ArrowUp, CornerDownRight, X, Mic, MicOff } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { COLORS, GRADIENTS, SITE_CONFIG } from '@/lib/constants';
import { QnAPair } from '@/lib/types/cache';
import ShareDialog from './ShareDialog';
import PromptEnhancerModal from './PromptEnhancerModal';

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
  selectedPDFText?: string | null;
  onClearPDFSelection?: () => void;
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
  selectedPDFText = null,
  onClearPDFSelection,
}: ChatBoxProps) {
  const [input, setInput] = useState('');
  const [dynamicSuggestions, setDynamicSuggestions] = useState<QnAPair[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showPromptEnhancer, setShowPromptEnhancer] = useState(false);
  const [copiedMessageIndex, setCopiedMessageIndex] = useState<number | null>(null);
  const [readingMessageIndex, setReadingMessageIndex] = useState<number | null>(null);
  const [loadingAudioIndex, setLoadingAudioIndex] = useState<number | null>(null);
  const [hasUserTyped, setHasUserTyped] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingText, setRecordingText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const speechSynthesisRef = useRef<SpeechSynthesisUtterance | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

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
      // No input - hide suggestions and reset textarea height
      setDynamicSuggestions([]);
      setShowSuggestions(false);
      if (inputRef.current) {
        inputRef.current.style.height = 'auto';
      }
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

      // Include selected PDF text in the message if present
      let messageToSend = input;
      if (selectedPDFText) {
        messageToSend = `Regarding this text from the PDF:\n"${selectedPDFText}"\n\n${input}`;
      }

      onSendMessage(messageToSend);
      setInput('');
      setShowSuggestions(false);

      // Clear the selected text after sending
      if (selectedPDFText && onClearPDFSelection) {
        onClearPDFSelection();
      }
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

  // Initialize speech recognition once
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition && !recognitionRef.current) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          let interimTranscript = '';
          let finalTranscript = '';

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += transcript + ' ';
            } else {
              interimTranscript += transcript;
            }
          }

          const fullText = finalTranscript || interimTranscript;
          setRecordingText(fullText);
          setInput(fullText);
        };

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsRecording(false);
        };

        recognition.onend = () => {
          // Don't auto-restart, let the user control it
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // Ignore if already stopped
        }
      }
    };
  }, []);

  const startRecording = () => {
    if (recognitionRef.current) {
      try {
        setIsRecording(true);
        setRecordingText('');
        setInput('');
        recognitionRef.current.start();
      } catch (e) {
        console.error('Error starting recognition:', e);
        setIsRecording(false);
      }
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      try {
        setIsRecording(false);
        recognitionRef.current.stop();
      } catch (e) {
        console.error('Error stopping recognition:', e);
      }
      // Keep the text in the input field, don't auto-submit
      // User can review and manually send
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
                className={`flex items-center gap-2 px-3 py-2 rounded-lg font-display font-semibold text-xs transition-all ${showPDF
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
                {/* Selected PDF Text - Outside the bubble for user messages */}
                {message.role === 'user' && (() => {
                  if (message.content.startsWith('Regarding this text from the PDF:\n"')) {
                    const contentParts = message.content.split('\n\n');
                    if (contentParts.length >= 2) {
                      const pdfTextLine = contentParts[0];
                      const pdfText = pdfTextLine.substring(
                        'Regarding this text from the PDF:\n"'.length,
                        pdfTextLine.lastIndexOf('"')
                      );
                      return (
                        <div className="max-w-[80%] mb-1">
                          <div className="flex items-start gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg opacity-60">
                            <CornerDownRight className="w-3.5 h-3.5 text-gray-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                            <p className="text-xs text-gray-700 flex-1 line-clamp-2 font-inter">
                              {pdfText}
                            </p>
                          </div>
                        </div>
                      );
                    }
                  }
                  return null;
                })()}

                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-2 shadow-md ${message.role === 'user'
                    ? 'bg-purple-50 border border-purple-100'
                    : 'bg-white border'
                    }`}
                  style={{
                    color: message.role === 'user' ? COLORS.textPrimary : COLORS.textPrimary,
                    borderColor: message.role === 'assistant' ? COLORS.border : undefined,
                  }}
                >

                  {message.role === 'assistant' ? (
                    <div
                      className="prose prose-sm max-w-none"
                      onClick={(e) => {
                        const target = e.target as HTMLElement;
                        if (target.tagName === 'A' && target.getAttribute('href') === '#enhance-prompt') {
                          e.preventDefault();
                          setShowPromptEnhancer(true);
                        }
                      }}
                    >
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <>
                      {(() => {
                        // Parse the message to extract actual message without PDF text
                        if (message.content.startsWith('Regarding this text from the PDF:\n"')) {
                          const contentParts = message.content.split('\n\n');
                          if (contentParts.length >= 2) {
                            const actualMessage = contentParts.slice(1).join('\n\n');
                            return (
                              <p className="text-sm font-inter whitespace-pre-wrap leading-relaxed">
                                {actualMessage}
                              </p>
                            );
                          }
                        }
                        return (
                          <p className="text-sm font-inter whitespace-pre-wrap leading-relaxed">
                            {message.content}
                          </p>
                        );
                      })()}
                    </>
                  )}

                  {/* References section - Only for assistant messages with references */}
                  {message.role === 'assistant' && streamingMessageIndex !== index && message.references && message.references.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs font-medium text-gray-600 mb-2">Sources</p>
                      <div className="space-y-1">
                        {message.references.map((ref, refIndex) => (
                          <a
                            key={refIndex}
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 py-1 text-xs text-gray-700 hover:text-gray-900 hover:underline transition-colors group"
                          >
                            <svg className="w-3 h-3 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                            </svg>
                            <span className="flex-1 truncate">{ref.title}</span>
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
          <div className={`mb-3 flex items-center justify-center gap-2 text-xs text-gray-500 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 ${!hasUserTyped ? 'animate-pulse' : ''}`}>
            <Lightbulb className={`w-3.5 h-3.5 text-gray-600 ${!hasUserTyped ? 'animate-pulse' : ''}`} />
            <p>
              <span className="font-medium text-gray-700">Tip:</span> Type <kbd className="px-1.5 py-0.5 bg-white border border-gray-300 rounded text-gray-700 font-mono text-xs mx-1">/</kbd> to see all suggested questions, or start typing to filter
            </p>
          </div>
        )}

        {/* Input Form with Selected Text Connected */}
        <div className="relative rounded-xl shadow-sm overflow-hidden" style={{ border: `1px solid ${COLORS.border}`, backgroundColor: COLORS.white }}>
          {/* Selected PDF Text Display - Connected to Input */}
          {selectedPDFText && (
            <div className="flex items-start gap-2 px-3 py-2 bg-gray-50 border-b border-gray-200">
              <CornerDownRight className="w-3.5 h-3.5 text-gray-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
              <p className="text-xs text-gray-700 flex-1 line-clamp-2 font-inter">
                {selectedPDFText}
              </p>
              <button
                onClick={onClearPDFSelection}
                className="p-1 rounded hover:bg-gray-100 transition-colors flex-shrink-0"
                title="Clear selection"
              >
                <X className="w-3.5 h-3.5 text-gray-600" strokeWidth={2} />
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-end gap-3 p-3">
            {isRecording ? (
              /* Voice Recording Wave Animation */
              <div className="flex-1 flex items-center gap-0.5 px-4 py-2">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gray-300 rounded-full"
                    style={{
                      height: '3px',
                      animation: `wave 1s ease-in-out infinite`,
                      animationDelay: `${i * 0.08}s`,
                    }}
                  />
                ))}
              </div>
            ) : (
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (!hasUserTyped) {
                    setHasUserTyped(true);
                  }
                  // Auto-resize textarea
                  e.target.style.height = 'auto';
                  e.target.style.height = Math.min(e.target.scrollHeight, 200) + 'px';
                }}
                onKeyDown={(e) => {
                  // Submit on Enter (without Shift)
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e as any);
                  }
                }}
                placeholder="Type your message..."
                className="flex-1 font-inter bg-transparent border-0 focus:outline-none focus:ring-0 text-sm resize-none overflow-y-auto py-2"
                style={{
                  color: COLORS.textPrimary,
                  minHeight: '36px',
                  maxHeight: '200px',
                  lineHeight: '20px',
                }}
                rows={1}
                disabled={isLoading || (streamingMessageIndex === 0)}
              />
            )}

            {/* Voice Input Button */}
            <button
              type="button"
              onClick={isRecording ? stopRecording : startRecording}
              disabled={isLoading || (streamingMessageIndex === 0)}
              className={`w-9 h-9 rounded-full font-display font-bold transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center flex-shrink-0 ${
                isRecording
                  ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
              title={isRecording ? "Stop recording" : "Start voice input"}
            >
              {isRecording ? (
                <MicOff className="w-4 h-4 text-white" strokeWidth={2} />
              ) : (
                <Mic className="w-4 h-4 text-gray-600" strokeWidth={2} />
              )}
            </button>

            {/* Send Button */}
            {!isRecording && (
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className={`w-9 h-9 rounded-full font-display font-bold text-white transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center hover:scale-105 active:scale-95 flex-shrink-0 ${input.trim() && !isLoading
                  ? 'bg-purple-600 hover:bg-purple-700'
                  : 'bg-gray-300'
                  }`}
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2} />
                ) : (
                  <ArrowUp className="w-4 h-4" strokeWidth={2} />
                )}
              </button>
            )}
          </form>

          {/* Add keyframes for wave animation */}
          <style jsx>{`
            @keyframes wave {
              0%, 100% {
                height: 3px;
              }
              50% {
                height: 12px;
              }
            }
          `}</style>
        </div>
      </div>

      {/* Share Dialog */}
      <ShareDialog isOpen={showShareDialog} onClose={handleShareAndNavigate} />

      {/* Prompt Enhancer Modal */}
      <PromptEnhancerModal
        isOpen={showPromptEnhancer}
        onClose={() => setShowPromptEnhancer(false)}
      />
    </div>
  );
}
