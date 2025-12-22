'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import SplitView from '../components/SplitView';
import { Message } from '../components/ChatBox';
import { QnAPair } from '@/lib/types/cache';
import { extractPDFText, validatePDFFile } from '@/lib/pdfExtractor';
import { useAuth } from '@/lib/contexts/AuthContext';
import { getToolConfigClient, type ToolConfig } from '@/lib/toolConfigs';
import { safeGetItem, safeSetItem, safeRemoveItem } from '@/lib/safeStorage';

// Feature flag for daily limits (controls Firebase usage tracking)
const ENABLE_DAILY_LIMITS = process.env.NEXT_PUBLIC_ENABLE_DAILY_LIMITS === 'true';

export default function ChatPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [toolConfig, setToolConfig] = useState<ToolConfig | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [initialQuestion, setInitialQuestion] = useState('');
  const [pdfSessionId, setPdfSessionId] = useState<string>('');
  const [summary, setSummary] = useState<string>('');
  const [keyPoints, setKeyPoints] = useState<string[]>([]);
  const [suggestedQuestions, setSuggestedQuestions] = useState<QnAPair[]>([]);
  const [allQuestions, setAllQuestions] = useState<QnAPair[]>([]); // Store all Q&A pairs
  const [isAnalysisComplete, setIsAnalysisComplete] = useState(false);
  const [streamingMessageIndex, setStreamingMessageIndex] = useState<number | null>(null);

  // Generate unique session ID
  const generateSessionId = () => {
    return `pdf_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  };

  /**
   * Fisher-Yates shuffle algorithm for better randomization
   */
  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Load tool config on mount
  useEffect(() => {
    const config = getToolConfigClient();
    setToolConfig(config);
  }, []);

  // Warn user before refresh/leaving page if there's an active session
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      // Only show warning if user has started a session (has messages)
      if (messages.length > 0) {
        e.preventDefault();
        // Chrome requires returnValue to be set
        e.returnValue = 'Your session will be ended if you refresh or leave this page. Are you sure?';
        return e.returnValue;
      }
    };

    const handleUnload = () => {
      // Clear session storage when leaving
      if (messages.length > 0) {
        safeRemoveItem('pdfFileName');
        safeRemoveItem('pdfFileSize');
        safeRemoveItem('pdfFileData');
        safeRemoveItem('initialQuestion');
        safeRemoveItem('pdfText');
        safeRemoveItem('userId');
        safeRemoveItem('userEmail');
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('unload', handleUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('unload', handleUnload);
    };
  }, [messages]);

  // Handle browser back button - navigate to home after confirmation
  // Use a ref to track if we've already set up the history state
  const historyStateSet = useRef(false);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let isNavigatingAway = false;

    const handlePopState = () => {
      if (isNavigatingAway) return;
      if (messagesRef.current.length === 0) return;

      // Show confirmation dialog
      setTimeout(() => {
        const confirmed = window.confirm(
          'Are you sure you want to leave? Your current session will be ended and chat history will be lost.'
        );

        if (confirmed) {
          isNavigatingAway = true;

          // Clear session storage
          safeRemoveItem('pdfFileName');
          safeRemoveItem('pdfFileSize');
          safeRemoveItem('pdfFileData');
          safeRemoveItem('initialQuestion');
          safeRemoveItem('pdfText');
          safeRemoveItem('userId');
          safeRemoveItem('userEmail');

          // Navigate to home
          window.location.href = '/';
        } else {
          // User cancelled - push state again to stay on page
          try {
            window.history.pushState(null, '', window.location.href);
          } catch (e) {
            // Ignore pushState errors
          }
        }
      }, 10);
    };

    // Only set up history state once
    if (!historyStateSet.current) {
      try {
        window.history.pushState(null, '', window.location.href);
        historyStateSet.current = true;
      } catch (e) {
        // Ignore pushState errors
      }
    }

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []); // Empty dependency - only run once on mount

  // Load file and start analysis on mount
  useEffect(() => {
    if (!toolConfig) return;

    const storedFileName = safeGetItem('pdfFileName');
    const storedFileSize = safeGetItem('pdfFileSize');
    const storedFileData = safeGetItem('pdfFileData');
    const storedPdfText = safeGetItem('pdfText');
    const storedQuestion = safeGetItem('initialQuestion');
    const storedUserId = safeGetItem('userId');
    const storedUserEmail = safeGetItem('userEmail');

    if (storedFileName && storedFileSize && storedFileData) {
      try {
        // Reconstruct the File object from stored data
        // Note: atob() can throw on invalid base64 (e.g., corrupted data in iOS Safari)
        const byteCharacters = atob(storedFileData);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: 'application/pdf' });
        const reconstructedFile = new File([blob], storedFileName, { type: 'application/pdf' });

        setFile(reconstructedFile);

        // Generate session ID
        const sessionId = generateSessionId();
        setPdfSessionId(sessionId);

        // Store initial question for later
        if (storedQuestion) {
          setInitialQuestion(storedQuestion);
        }

        // Start PDF analysis (pass stored pdfText and user info to avoid re-extraction)
        analyzePDF(
          reconstructedFile,
          sessionId,
          storedQuestion || '',
          storedPdfText || null,
          storedUserId || null,
          storedUserEmail || null
        );
      } catch (e) {
        // Failed to reconstruct file (corrupted data, iOS private mode issues, etc.)
        console.error('Failed to reconstruct PDF file:', e);
        // Clear corrupted data and redirect to home
        safeRemoveItem('pdfFileName');
        safeRemoveItem('pdfFileSize');
        safeRemoveItem('pdfFileData');
        safeRemoveItem('pdfText');
        router.push('/');
      }
    } else {
      // No file found, redirect to home
      router.push('/');
    }
  }, [toolConfig]);

  /**
   * Analyze PDF with Claude and cache results
   */
  const analyzePDF = async (
    pdfFile: File,
    sessionId: string,
    initialQ: string,
    storedPdfText: string | null = null,
    storedUserId: string | null = null,
    storedUserEmail: string | null = null
  ) => {
    setIsAnalyzing(true);

    try {
      // Validate PDF file
      const validation = validatePDFFile(pdfFile);
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      // Use stored pdfText if available, otherwise extract
      const pdfText = storedPdfText || await extractPDFText(pdfFile);

      // Use stored user info if available, otherwise fall back to user object
      const userId = storedUserId || user?.uid;
      const userEmail = storedUserEmail || user?.email;

      // Call analyze endpoint with extracted text and user auth info
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          pdfSessionId: sessionId,
          fileName: pdfFile.name,
          fileSize: pdfFile.size,
          pdfText,
          userId,
          userEmail,
          toolConfigId: toolConfig?.id || 'general',
        }),
      });

      const result = await response.json();

      // Check for daily limit exceeded
      if (!result.success && result.dailyLimitReached) {
        // Redirect back to home with daily limit info
        safeSetItem('dailyLimitReached', 'true');
        if (result.resetTime) {
          safeSetItem('limitResetTime', result.resetTime);
        }
        router.push('/');
        return;
      }

      if (result.success && result.data) {
        // INCREMENT USAGE COUNTER (client-side after successful analysis)
        // Only track usage if daily limits feature is enabled
        if (ENABLE_DAILY_LIMITS && userId && userEmail) {
          try {
            const { incrementUserUsage } = await import('@/lib/usageTracking');
            await incrementUserUsage(
              userId,
              userEmail,
              toolConfig?.id || 'general',
              pdfFile.name,
              pdfFile.size
            );
          } catch (e) {
            console.warn('Usage tracking failed:', e);
          }
        }

        // Safely extract data with fallbacks
        const summaryText = result.data.summary || 'Summary not available';
        const keyPointsArray = Array.isArray(result.data.keyPoints) ? result.data.keyPoints : [];
        const detailedAnalysisText = result.data.detailedAnalysis || '';
        const qnaSetArray = Array.isArray(result.data.qnaSet) ? result.data.qnaSet : [];
        const referencesArray = Array.isArray(result.data.references) ? result.data.references : [];

        // Store summary and keyPoints
        setSummary(summaryText);
        setKeyPoints(keyPointsArray);

        // Store ALL questions for rotation and display
        const shuffledQuestions = shuffleArray<QnAPair>(qnaSetArray);
        setAllQuestions(shuffledQuestions);

        // Set ALL questions as suggested questions (for "/" trigger in ChatBox)
        setSuggestedQuestions(shuffledQuestions);

        // Show comprehensive analysis as first message with streaming effect
        const keyPointsList = keyPointsArray.map((point: string) => `- ${point}`).join('\n');
        const fullContent = `## Document Summary\n\n${summaryText}\n\n## Detailed Analysis\n\n${detailedAnalysisText}\n\n## Key Points\n\n${keyPointsList}`;

        // Stream the message character by character
        const summaryMessage: Message = {
          role: 'assistant',
          content: '',
          references: referencesArray
        };
        setMessages([summaryMessage]);
        setStreamingMessageIndex(0);

        // Smooth streaming effect - use setInterval for iOS compatibility
        try {
          let currentIndex = 0;
          const charsPerUpdate = 5; // Characters to add per update
          const updateInterval = 16; // ~60fps

          const streamInterval = setInterval(() => {
            try {
              currentIndex = Math.min(currentIndex + charsPerUpdate, fullContent.length);

              setMessages((prev) => {
                const newMessages = [...prev];
                const lastMsg = newMessages[0];
                return [{
                  ...lastMsg,
                  content: fullContent.substring(0, currentIndex),
                }];
              });

              if (currentIndex >= fullContent.length) {
                clearInterval(streamInterval);
                setStreamingMessageIndex(null);
              }
            } catch (e) {
              clearInterval(streamInterval);
              setMessages([{
                ...summaryMessage,
                content: fullContent,
              }]);
              setStreamingMessageIndex(null);
            }
          }, updateInterval);
        } catch (e) {
          // Fallback: show full content immediately if streaming fails
          setMessages([{
            ...summaryMessage,
            content: fullContent,
          }]);
          setStreamingMessageIndex(null);
        }

        setIsAnalysisComplete(true);

        // If there's an initial question, send it
        if (initialQ) {
          safeRemoveItem('initialQuestion');
          // Wait a bit for user to see summary
          setTimeout(() => {
            handleSendMessage(initialQ);
          }, 1000);
        }
      } else {
        throw new Error(result.error || 'Failed to analyze PDF');
      }
    } catch (error) {
      const errorMessage: Message = {
        role: 'assistant',
        content: '❌ Sorry, I encountered an error analyzing your PDF. Please try uploading it again.',
      };
      setMessages([errorMessage]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  /**
   * Send message to chat endpoint
   */
  const handleSendMessage = async (message: string) => {
    if (!pdfSessionId || !isAnalysisComplete) {
      return;
    }

    const userMessage: Message = { role: 'user', content: message };
    setMessages((prev) => [...prev, userMessage]);

    setIsLoading(true);

    try {
      // Build conversation history
      const conversationHistory = messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await fetch('/api/chatpdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          conversationHistory,
          pdfContext: {
            summary,
            keyPoints,
            fileName: file?.name || '',
            toolConfigId: toolConfig?.id || 'general',
          },
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Safely extract response data
        const fullResponse = data.response || 'Response not available';
        const responseReferences = Array.isArray(data.references) ? data.references : [];

        // Add empty message first - references will come from API response if available
        const aiMessage: Message = {
          role: 'assistant',
          content: '',
          references: responseReferences
        };
        setMessages((prev) => {
          const newMessages = [...prev, aiMessage];
          setStreamingMessageIndex(newMessages.length - 1);
          return newMessages;
        });

        // Smooth streaming effect - use setInterval for iOS compatibility
        try {
          let currentIndex = 0;
          const charsPerUpdate = 5;
          const updateInterval = 16;

          const streamInterval = setInterval(() => {
            try {
              currentIndex = Math.min(currentIndex + charsPerUpdate, fullResponse.length);

              setMessages((prev) => {
                const newMessages = [...prev];
                const lastMsg = newMessages[newMessages.length - 1];
                newMessages[newMessages.length - 1] = {
                  ...lastMsg,
                  content: fullResponse.substring(0, currentIndex),
                };
                return newMessages;
              });

              if (currentIndex >= fullResponse.length) {
                clearInterval(streamInterval);
                setStreamingMessageIndex(null);
              }
            } catch (e) {
              clearInterval(streamInterval);
              setMessages((prev) => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = {
                  ...newMessages[newMessages.length - 1],
                  content: fullResponse,
                };
                return newMessages;
              });
              setStreamingMessageIndex(null);
            }
          }, updateInterval);
        } catch (e) {
          // Fallback: show full response immediately
          setMessages((prev) => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1] = {
              ...newMessages[newMessages.length - 1],
              content: fullResponse,
            };
            return newMessages;
          });
          setStreamingMessageIndex(null);
        }
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch (error) {
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Sorry, unable to process your request. I would need more context. And it should be related to the PDF you uploaded.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Regenerate a response
   */
  const handleRegenerateResponse = async (messageIndex: number) => {
    // Find the user message that triggered this response
    if (messageIndex < 1) return; // Can't regenerate first message

    const userMessage = messages[messageIndex - 1];
    if (userMessage.role !== 'user') return;

    // Remove the assistant response and regenerate
    setMessages((prev) => prev.slice(0, messageIndex));
    await handleSendMessage(userMessage.content);
  };

  /**
   * Handle clicking a suggested question
   * Directly uses the cached answer instead of going through API
   */
  const handleSuggestedQuestion = (question: string) => {
    // Find the Q&A pair from all questions
    const qnaPair = allQuestions.find(q => q.question === question);

    if (qnaPair) {
      // Safely extract data
      const fullAnswer = qnaPair.answer || 'Answer not available';
      const qnaReferences = Array.isArray(qnaPair.references) ? qnaPair.references : [];

      // Add user message
      const userMessage: Message = {
        role: 'user',
        content: question,
      };

      // Add empty assistant response with references if available
      const assistantMessage: Message = {
        role: 'assistant',
        content: '',
        references: qnaReferences
      };

      setMessages(prev => {
        const newMessages = [...prev, userMessage, assistantMessage];
        setStreamingMessageIndex(newMessages.length - 1);
        return newMessages;
      });

      // Smooth streaming effect - use setInterval for iOS compatibility
      try {
        let currentIndex = 0;
        const charsPerUpdate = 5;
        const updateInterval = 16;

        const streamInterval = setInterval(() => {
          try {
            currentIndex = Math.min(currentIndex + charsPerUpdate, fullAnswer.length);

            setMessages((prev) => {
              const newMessages = [...prev];
              const lastMsg = newMessages[newMessages.length - 1];
              newMessages[newMessages.length - 1] = {
                ...lastMsg,
                content: fullAnswer.substring(0, currentIndex),
              };
              return newMessages;
            });

            if (currentIndex >= fullAnswer.length) {
              clearInterval(streamInterval);
              setStreamingMessageIndex(null);
            }
          } catch (e) {
            clearInterval(streamInterval);
            setMessages((prev) => {
              const newMessages = [...prev];
              newMessages[newMessages.length - 1] = {
                ...newMessages[newMessages.length - 1],
                content: fullAnswer,
              };
              return newMessages;
            });
            setStreamingMessageIndex(null);
          }
        }, updateInterval);
      } catch (e) {
        // Fallback: show full answer immediately
        setMessages((prev) => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = {
            ...newMessages[newMessages.length - 1],
            content: fullAnswer,
          };
          return newMessages;
        });
        setStreamingMessageIndex(null);
      }
    } else {
      // Fallback: send through normal flow
      handleSendMessage(question);
    }

    // No need to rotate questions - user will see all questions when typing "/" again
  };

  /**
   * Navigate back to home
   */
  const handleBackHome = () => {
    // Clear session storage
    safeRemoveItem('pdfFileName');
    safeRemoveItem('pdfFileSize');
    safeRemoveItem('pdfFileData');
    safeRemoveItem('initialQuestion');

    // Navigate to home
    router.push('/');
  };

  // Loading state
  if (!file) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-50 via-purple-50/30 to-blue-50/30">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent mb-4"></div>
          <p className="text-lg font-display text-gray-700">Loading your PDF...</p>
        </div>
      </div>
    );
  }

  // Analyzing state with engaging animations
  if (isAnalyzing) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-50 via-purple-50/30 to-blue-50/30 relative overflow-hidden">
        {/* Floating animated orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="text-center max-w-2xl px-6 relative z-10">
          {/* Animated Logo/Icon */}
          <div className="relative mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-500 to-blue-500 shadow-2xl animate-bounce mb-4">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            {/* Pulsing rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border-4 border-purple-300 animate-ping opacity-20"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-40 h-40 rounded-full border-4 border-blue-300 animate-ping opacity-10" style={{ animationDelay: '0.5s' }}></div>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            YapPDF.ai is Working Its Magic ✨
          </h2>

          {/* Animated feature list */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-center gap-3 text-gray-700 animate-fade-in">
              <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
              <p className="text-lg font-medium">Reading your document page by page</p>
            </div>
            <div className="flex items-center justify-center gap-3 text-gray-700 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: '0.3s' }}></div>
              <p className="text-lg font-medium">Extracting key insights and themes</p>
            </div>
            <div className="flex items-center justify-center gap-3 text-gray-700 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" style={{ animationDelay: '0.6s' }}></div>
              <p className="text-lg font-medium">Generating intelligent Q&A pairs</p>
            </div>
          </div>

          {/* Progress indicator */}
          <div className="relative w-full max-w-md mx-auto mb-6">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 rounded-full animate-shimmer"></div>
            </div>
          </div>

          {/* Marketing copy */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-purple-100 animate-fade-in" style={{ animationDelay: '1s' }}>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Did you know?</strong> YapPDF.ai understands context, relationships, and even complex technical terms in your documents.
            </p>
            <p className="text-xs text-gray-500">
              This usually takes 30-60 seconds - Powered by advanced AI
            </p>
          </div>

          {/* Fun fact carousel could go here */}
          <div className="mt-6 animate-fade-in" style={{ animationDelay: '1.5s' }}>
            <p className="text-sm text-gray-500 italic">
              "The smarter way to read PDFs"
            </p>
          </div>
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
      suggestedQuestions={suggestedQuestions}
      onSuggestedQuestionClick={handleSuggestedQuestion}
      pdfSessionId={pdfSessionId}
      agentName={toolConfig?.agentName || 'Yap AI'}
      streamingMessageIndex={streamingMessageIndex}
      onRegenerateResponse={handleRegenerateResponse}
    />
  );
}
