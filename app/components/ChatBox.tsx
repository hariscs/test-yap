'use client';

import { useState, useRef, useEffect } from 'react';
import { Sparkles, FileText, PanelLeftOpen, Lightbulb, LogOut, Copy, Check, Volume2, VolumeX, Loader2, ArrowUp, CornerDownRight, X, Mic, MicOff, Download, MoreVertical, Search, ChevronUp, ChevronDown } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { COLORS, GRADIENTS, SITE_CONFIG } from '@/lib/constants';
import { QnAPair } from '@/lib/types/cache';
import ShareDialog from './ShareDialog';
import PromptEnhancerModal from './PromptEnhancerModal';
import EndSessionModal from './EndSessionModal';

export interface Reference {
  url: string;
  title: string;
  description?: string;
}

export interface Reference {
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
  const [showEndSessionModal, setShowEndSessionModal] = useState(false);
  const [copiedMessageIndex, setCopiedMessageIndex] = useState<number | null>(null);
  const [readingMessageIndex, setReadingMessageIndex] = useState<number | null>(null);
  const [loadingAudioIndex, setLoadingAudioIndex] = useState<number | null>(null);
  const [hasUserTyped, setHasUserTyped] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingText, setRecordingText] = useState('');
  const [showMenuDropdown, setShowMenuDropdown] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [searchMatches, setSearchMatches] = useState<Array<{ messageIndex: number; matchIndex: number }>>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const speechSynthesisRef = useRef<SpeechSynthesisUtterance | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const menuDropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const matchRefs = useRef<Map<string, HTMLElement>>(new Map());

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

  const handleEndSession = () => {
    setShowEndSessionModal(true);
  };

  const handleEndSessionConfirm = () => {
    setShowEndSessionModal(false);
    if (onBackHome) {
      onBackHome();
    }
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

  // Handle ESC key to close suggestions and menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showSuggestions) {
          setShowSuggestions(false);
          setInput('');
        }
        if (showMenuDropdown) {
          setShowMenuDropdown(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showSuggestions, showMenuDropdown]);

  // Handle click outside to close menu dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuDropdownRef.current && !menuDropdownRef.current.contains(event.target as Node)) {
        setShowMenuDropdown(false);
      }
    };

    if (showMenuDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMenuDropdown]);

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

          // Process ALL results from the beginning to capture complete transcript
          for (let i = 0; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += transcript + ' ';
            } else {
              interimTranscript += transcript;
            }
          }

          const fullText = (finalTranscript + interimTranscript).trim();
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

  // Search handlers
  const handleSearchOpen = () => {
    setShowSearch(true);
    setTimeout(() => searchInputRef.current?.focus(), 100);
  };

  const handleSearchClose = () => {
    setShowSearch(false);
    setSearchQuery('');
    setSearchMatches([]);
    setCurrentMatchIndex(0);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchMatches([]);
      setCurrentMatchIndex(0);
      return;
    }

    // Find all matches in messages
    const matches: Array<{ messageIndex: number; matchIndex: number }> = [];
    const lowerQuery = query.toLowerCase();

    messages.forEach((message, messageIndex) => {
      const content = message.content.toLowerCase();
      let startIndex = 0;
      let matchIndex = 0;

      while (startIndex < content.length) {
        const index = content.indexOf(lowerQuery, startIndex);
        if (index === -1) break;

        matches.push({ messageIndex, matchIndex });
        matchIndex++;
        startIndex = index + 1;
      }
    });

    setSearchMatches(matches);
    setCurrentMatchIndex(matches.length > 0 ? 0 : 0);
  };

  const handleSearchNext = () => {
    if (searchMatches.length === 0) return;
    const nextIndex = (currentMatchIndex + 1) % searchMatches.length;
    setCurrentMatchIndex(nextIndex);
  };

  const handleSearchPrev = () => {
    if (searchMatches.length === 0) return;
    const prevIndex = (currentMatchIndex - 1 + searchMatches.length) % searchMatches.length;
    setCurrentMatchIndex(prevIndex);
  };

  const scrollToMatch = (matchIndex: number) => {
    if (matchIndex >= searchMatches.length) return;
    const match = searchMatches[matchIndex];
    const matchKey = `match-${match.messageIndex}-${match.matchIndex}`;

    // Use requestAnimationFrame to ensure DOM is updated
    requestAnimationFrame(() => {
      const element = matchRefs.current.get(matchKey);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  };

  // Scroll to current match when it changes
  useEffect(() => {
    if (searchMatches.length > 0 && currentMatchIndex < searchMatches.length) {
      // Delay scroll slightly to ensure highlights are rendered
      const timer = setTimeout(() => {
        scrollToMatch(currentMatchIndex);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [currentMatchIndex, searchMatches]);

  // Helper function to highlight search matches in text
  // Uses character position from original message to determine match index
  const highlightText = (text: string, messageIndex: number, startPosition: number = 0) => {
    if (!searchQuery.trim() || searchMatches.length === 0) {
      return <span>{text}</span>;
    }

    const lowerText = text.toLowerCase();
    const lowerQuery = searchQuery.toLowerCase();
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;

    // Get the original message content to calculate absolute positions
    const originalContent = messages[messageIndex]?.content || '';
    const lowerOriginal = originalContent.toLowerCase();

    while (lastIndex < text.length) {
      const index = lowerText.indexOf(lowerQuery, lastIndex);
      if (index === -1) {
        parts.push(<span key={`text-${lastIndex}`}>{text.substring(lastIndex)}</span>);
        break;
      }

      // Add text before match
      if (index > lastIndex) {
        parts.push(<span key={`text-${lastIndex}`}>{text.substring(lastIndex, index)}</span>);
      }

      // Calculate absolute position in original message
      const absolutePosition = startPosition + index;

      // Find match index by counting occurrences before this position
      let localMatchIndex = 0;
      let searchPos = 0;
      while (searchPos < absolutePosition) {
        const foundPos = lowerOriginal.indexOf(lowerQuery, searchPos);
        if (foundPos === -1 || foundPos >= absolutePosition) break;
        localMatchIndex++;
        searchPos = foundPos + 1;
      }

      // Find the global match index
      const globalMatchIndex = searchMatches.findIndex(
        match => match.messageIndex === messageIndex && match.matchIndex === localMatchIndex
      );

      const matchKey = `match-${messageIndex}-${localMatchIndex}`;
      const isCurrentMatch = globalMatchIndex === currentMatchIndex;

      parts.push(
        <mark
          key={matchKey}
          ref={(el) => {
            if (el) {
              matchRefs.current.set(matchKey, el);
            } else {
              matchRefs.current.delete(matchKey);
            }
          }}
          className={`rounded px-0.5 ${
            isCurrentMatch
              ? 'bg-yellow-400 text-gray-900 font-medium'
              : 'bg-yellow-200 text-gray-900'
          }`}
        >
          {text.substring(index, index + searchQuery.length)}
        </mark>
      );

      lastIndex = index + searchQuery.length;
    }

    return <>{parts}</>;
  };

  const exportChatToPDF = async () => {
    const jsPDF = (await import('jspdf')).default;
    const doc = new jsPDF();

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    const maxWidth = pageWidth - 2 * margin;
    let yPosition = margin;

    // Helper function to check if message is an error/validation message
    const isErrorMessage = (content: string): boolean => {
      // Check for common error patterns
      return (
        content.includes('Sorry, unable to process your request') ||
        content.includes('Please write something meaningful') ||
        content.includes('Invalid query') ||
        content.includes('Query too') ||
        content.includes('#enhance-prompt') ||
        content.includes('You get the best results with properly formatted')
      );
    };

    // Helper function to clean text from special characters
    const cleanText = (text: string): string => {
      return text
        // Remove markdown bold/italic
        .replace(/\*\*/g, '')
        .replace(/\*/g, '')
        .replace(/__/g, '')
        .replace(/_/g, '')
        // Remove markdown links but keep text: [text](url) -> text
        .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
        // Remove markdown headers
        .replace(/^#+\s*/gm, '')
        // Remove bullet points with special chars
        .replace(/^[\-\*\+]\s*/gm, '- ')
        // Remove emoji and special unicode characters
        .replace(/[\u{1F600}-\u{1F64F}]/gu, '') // Emoticons
        .replace(/[\u{1F300}-\u{1F5FF}]/gu, '') // Symbols & pictographs
        .replace(/[\u{1F680}-\u{1F6FF}]/gu, '') // Transport & map
        .replace(/[\u{1F1E0}-\u{1F1FF}]/gu, '') // Flags
        .replace(/[\u{2600}-\u{26FF}]/gu, '')   // Misc symbols
        .replace(/[\u{2700}-\u{27BF}]/gu, '')   // Dingbats
        // Remove other special characters but keep basic punctuation
        .replace(/[^\x20-\x7E\n\r]/g, '')
        .trim();
    };

    // Filter messages to exclude error messages
    const validMessages = messages.filter(msg => !isErrorMessage(msg.content));

    if (validMessages.length === 0) {
      alert('No valid messages to export');
      return;
    }

    // Check if first message is the initial PDF analysis (assistant message without user question)
    const firstMessage = validMessages[0];
    const hasInitialAnalysis = firstMessage?.role === 'assistant';

    let initialAnalysis: {
      content: string;
      references?: Reference[];
    } | null = null;

    let startIndex = 0;

    if (hasInitialAnalysis) {
      initialAnalysis = {
        content: cleanText(firstMessage.content),
        references: firstMessage.references,
      };
      startIndex = 1; // Start Q&A pairing from second message
    }

    // Group messages into Q&A pairs
    const qaPairs: Array<{
      question: string;
      answer: string;
      references?: Reference[];
    }> = [];

    for (let i = startIndex; i < validMessages.length; i++) {
      if (validMessages[i].role === 'user') {
        let question = validMessages[i].content;

        // Clean PDF prefix from question
        if (question.startsWith('Regarding this text from the PDF:\n"')) {
          const parts = question.split('\n\n');
          if (parts.length >= 2) {
            question = parts.slice(1).join('\n\n');
          }
        }

        const answer = validMessages[i + 1]?.role === 'assistant' ? validMessages[i + 1].content : '';
        const refs = validMessages[i + 1]?.references;

        if (answer) {
          qaPairs.push({
            question: cleanText(question),
            answer: cleanText(answer),
            references: refs,
          });
          i++; // Skip the answer message in the next iteration
        }
      }
    }

    if (!initialAnalysis && qaPairs.length === 0) {
      alert('No content to export');
      return;
    }

    // Helper to add new page if needed
    const checkNewPage = (requiredSpace: number) => {
      if (yPosition + requiredSpace > pageHeight - margin) {
        doc.addPage();
        yPosition = margin;
        return true;
      }
      return false;
    };

    // Professional Header - Dark elegant design
    doc.setFillColor(26, 26, 26); // Dark charcoal
    doc.rect(0, 0, pageWidth, 35, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text(`${SITE_CONFIG.name}`, margin, 13);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text('Conversation Summary', margin, 22);

    // Metadata in light gray
    doc.setFontSize(8);
    doc.setTextColor(200, 200, 200);
    const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    doc.text(dateStr, pageWidth - margin - 45, 13);
    doc.text(`${qaPairs.length} Q&A Pairs`, pageWidth - margin - 45, 20);

    yPosition = 50;

    // Render Initial PDF Analysis if present
    if (initialAnalysis) {
      // Parse the initial analysis content for sections
      const content = initialAnalysis.content;
      const lines = content.split('\n');

      let i = 0;
      let lastWasHeading = false;

      while (i < lines.length) {
        const line = lines[i].trim();

        if (!line) {
          i++;
          continue;
        }

        checkNewPage(15);

        // Check if line is a major heading (Document Summary, Detailed Analysis, Key Points)
        // Match both with ## prefix and without (plain text)
        const isMajorHeading = line.match(/^(##\s*)?(Document Summary|Detailed Analysis|Key Points):?$/i);

        // Check if line is any heading (starts with ##)
        const isHeading = line.startsWith('##');

        if (isMajorHeading) {
          // Major section headings - more prominent
          const headingText = line.replace(/^#+\s*/, '').replace(/:$/, '').trim();

          // Add extra space before heading (except first one)
          if (yPosition > 50) {
            yPosition += 8;
          }

          doc.setFontSize(12);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(0, 0, 0);
          doc.text(headingText, margin, yPosition);
          yPosition += 12; // More space after major headings
          lastWasHeading = true;
          i++;
        }
        else if (isHeading) {
          // Regular headings
          const headingText = line.replace(/^#+\s*/, '').trim();

          if (yPosition > 50 && !lastWasHeading) {
            yPosition += 6;
          }

          doc.setFontSize(10);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(20, 20, 20);
          doc.text(headingText, margin, yPosition);
          yPosition += 9;
          lastWasHeading = true;
          i++;
        }
        // Check for bold text pattern: **text**
        else if (line.includes('**')) {
          const boldText = line.replace(/\*\*/g, '');
          doc.setFontSize(9);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(40, 40, 40);
          doc.text(boldText, margin, yPosition);
          yPosition += 7;
          lastWasHeading = false;
          i++;
        }
        // Regular content - handle bullet points and paragraphs
        else {
          // Collect paragraph lines until we hit empty line or heading
          let paragraph = line;
          i++;

          while (i < lines.length && lines[i].trim() && !lines[i].startsWith('##') && !lines[i].includes('**')) {
            paragraph += ' ' + lines[i].trim();
            i++;
          }

          // Render paragraph
          doc.setFontSize(9);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(50, 50, 50);

          // Check if it's a bullet point
          const isBullet = paragraph.match(/^[-•\*]\s/);
          const textToRender = isBullet ? paragraph.replace(/^[-•\*]\s/, '') : paragraph;
          const indent = isBullet ? margin + 5 : margin;
          const textWidth = isBullet ? maxWidth - 8 : maxWidth - 2;

          const wrappedLines = doc.splitTextToSize(textToRender, textWidth);

          wrappedLines.forEach((wrappedLine: string, idx: number) => {
            if (checkNewPage(5)) {
              // Continue on new page
            }

            // Add bullet for first line if it's a bullet point
            if (isBullet && idx === 0) {
              doc.text('•', margin + 2, yPosition);
            }

            doc.text(wrappedLine, indent, yPosition);
            yPosition += 5;
          });

          yPosition += 3; // More space after paragraph
          lastWasHeading = false;
        }
      }

      // Sources for initial analysis with URLs
      if (initialAnalysis.references && initialAnalysis.references.length > 0) {
        yPosition += 10;
        checkNewPage(20);

        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text('Sources', margin, yPosition);
        yPosition += 8;

        doc.setFontSize(8);
        initialAnalysis.references.forEach((ref, idx) => {
          checkNewPage(20);

          // Reference number and title
          const refTitle = cleanText(ref.title);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(40, 40, 40);
          doc.text(`[${idx + 1}]`, margin, yPosition);

          doc.setFont('helvetica', 'normal');
          doc.setTextColor(60, 60, 60);
          const titleLines = doc.splitTextToSize(refTitle, maxWidth - 10);
          titleLines.forEach((line: string, lineIdx: number) => {
            if (checkNewPage(5)) {
              // Continue on new page
            }
            doc.text(line, margin + 8, yPosition);
            if (lineIdx < titleLines.length - 1) {
              yPosition += 4;
            }
          });
          yPosition += 5;

          // Reference URL
          doc.setFont('helvetica', 'italic');
          doc.setTextColor(80, 80, 180);
          const urlLines = doc.splitTextToSize(ref.url, maxWidth - 10);
          urlLines.forEach((line: string) => {
            if (checkNewPage(5)) {
              // Continue on new page
            }
            doc.text(line, margin + 8, yPosition);
            yPosition += 4;
          });

          yPosition += 5; // Space between sources
        });
      }

      // Separator before Q&A section - Professional line
      yPosition += 10;
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.3);
      doc.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 15;

      // Q&A Section Header if there are Q&A pairs
      if (qaPairs.length > 0) {
        checkNewPage(15);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text('QUESTIONS & ANSWERS', margin, yPosition);

        // Subtle underline
        doc.setDrawColor(180, 180, 180);
        doc.setLineWidth(0.5);
        doc.line(margin, yPosition + 2, margin + 75, yPosition + 2);

        yPosition += 12;
      }
    }

    // Q&A Pairs with structured formatting
    qaPairs.forEach((pair, index) => {
      const qNumber = index + 1;

      // Calculate required space
      const questionLines = doc.splitTextToSize(pair.question, maxWidth - 10);
      const answerLines = doc.splitTextToSize(pair.answer, maxWidth - 10);
      const requiredSpace = 20 + (questionLines.length * 5) + (answerLines.length * 5);

      checkNewPage(requiredSpace);

      // Question Label - Professional minimal style
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text(`Q${qNumber}`, margin, yPosition);

      // Question Text
      doc.setTextColor(50, 50, 50);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      questionLines.forEach((line: string) => {
        doc.text(line, margin + 10, yPosition);
        yPosition += 5;
      });

      yPosition += 4;

      // Answer Label
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text(`A${qNumber}`, margin, yPosition);

      // Answer Text
      doc.setTextColor(50, 50, 50);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      answerLines.forEach((line: string) => {
        if (checkNewPage(5)) {
          // Continue on new page
        }
        doc.text(line, margin + 10, yPosition);
        yPosition += 5;
      });

      // References
      if (pair.references && pair.references.length > 0) {
        yPosition += 3;
        checkNewPage(15);

        doc.setFontSize(8);
        doc.setFont('helvetica', 'italic');
        doc.setTextColor(100, 100, 100);
        doc.text('References:', margin + 10, yPosition);
        yPosition += 5;

        doc.setFont('helvetica', 'normal');
        pair.references.forEach((ref) => {
          checkNewPage(10);

          const refTitle = cleanText(ref.title);
          doc.setTextColor(110, 110, 110);
          doc.text(`  ${refTitle}`, margin + 12, yPosition);
          yPosition += 4;
        });
      }

      // Separator line - subtle
      yPosition += 6;
      doc.setDrawColor(220, 220, 220);
      doc.setLineWidth(0.3);
      doc.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 10;
    });

    // Footer on last page
    doc.setFontSize(8);
    doc.setFont('helvetica', 'italic');
    doc.setTextColor(156, 163, 175);
    const footerText = `This report was generated by ${SITE_CONFIG.name}`;
    doc.text(footerText, pageWidth / 2, pageHeight - 10, { align: 'center' });

    // Save the PDF
    const filename = `${SITE_CONFIG.name}-conversation-${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(filename);
  };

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

          // Process ALL results from the beginning to capture complete transcript
          for (let i = 0; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += transcript + ' ';
            } else {
              interimTranscript += transcript;
            }
          }

          const fullText = (finalTranscript + interimTranscript).trim();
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

  const exportChatToPDF = async () => {
    const jsPDF = (await import('jspdf')).default;
    const doc = new jsPDF();

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    const maxWidth = pageWidth - 2 * margin;
    let yPosition = margin;

    // Helper function to check if message is an error/validation message
    const isErrorMessage = (content: string): boolean => {
      // Check for common error patterns
      return (
        content.includes('Sorry, unable to process your request') ||
        content.includes('Please write something meaningful') ||
        content.includes('Invalid query') ||
        content.includes('Query too') ||
        content.includes('#enhance-prompt') ||
        content.includes('You get the best results with properly formatted')
      );
    };

    // Helper function to clean text from special characters
    const cleanText = (text: string): string => {
      return text
        // Remove markdown bold/italic
        .replace(/\*\*/g, '')
        .replace(/\*/g, '')
        .replace(/__/g, '')
        .replace(/_/g, '')
        // Remove markdown links but keep text: [text](url) -> text
        .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
        // Remove markdown headers
        .replace(/^#+\s*/gm, '')
        // Remove bullet points with special chars
        .replace(/^[\-\*\+]\s*/gm, '- ')
        // Remove emoji and special unicode characters
        .replace(/[\u{1F600}-\u{1F64F}]/gu, '') // Emoticons
        .replace(/[\u{1F300}-\u{1F5FF}]/gu, '') // Symbols & pictographs
        .replace(/[\u{1F680}-\u{1F6FF}]/gu, '') // Transport & map
        .replace(/[\u{1F1E0}-\u{1F1FF}]/gu, '') // Flags
        .replace(/[\u{2600}-\u{26FF}]/gu, '')   // Misc symbols
        .replace(/[\u{2700}-\u{27BF}]/gu, '')   // Dingbats
        // Remove other special characters but keep basic punctuation
        .replace(/[^\x20-\x7E\n\r]/g, '')
        .trim();
    };

    // Filter messages to exclude error messages
    const validMessages = messages.filter(msg => !isErrorMessage(msg.content));

    if (validMessages.length === 0) {
      alert('No valid messages to export');
      return;
    }

    // Check if first message is the initial PDF analysis (assistant message without user question)
    const firstMessage = validMessages[0];
    const hasInitialAnalysis = firstMessage?.role === 'assistant';

    let initialAnalysis: {
      content: string;
      references?: Reference[];
    } | null = null;

    let startIndex = 0;

    if (hasInitialAnalysis) {
      initialAnalysis = {
        content: cleanText(firstMessage.content),
        references: firstMessage.references,
      };
      startIndex = 1; // Start Q&A pairing from second message
    }

    // Group messages into Q&A pairs
    const qaPairs: Array<{
      question: string;
      answer: string;
      references?: Reference[];
    }> = [];

    for (let i = startIndex; i < validMessages.length; i++) {
      if (validMessages[i].role === 'user') {
        let question = validMessages[i].content;

        // Clean PDF prefix from question
        if (question.startsWith('Regarding this text from the PDF:\n"')) {
          const parts = question.split('\n\n');
          if (parts.length >= 2) {
            question = parts.slice(1).join('\n\n');
          }
        }

        const answer = validMessages[i + 1]?.role === 'assistant' ? validMessages[i + 1].content : '';
        const refs = validMessages[i + 1]?.references;

        if (answer) {
          qaPairs.push({
            question: cleanText(question),
            answer: cleanText(answer),
            references: refs,
          });
          i++; // Skip the answer message in the next iteration
        }
      }
    }

    if (!initialAnalysis && qaPairs.length === 0) {
      alert('No content to export');
      return;
    }

    // Helper to add new page if needed
    const checkNewPage = (requiredSpace: number) => {
      if (yPosition + requiredSpace > pageHeight - margin) {
        doc.addPage();
        yPosition = margin;
        return true;
      }
      return false;
    };

    // Professional Header - Dark elegant design
    doc.setFillColor(26, 26, 26); // Dark charcoal
    doc.rect(0, 0, pageWidth, 35, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text(`${SITE_CONFIG.name}`, margin, 13);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text('Conversation Summary', margin, 22);

    // Metadata in light gray
    doc.setFontSize(8);
    doc.setTextColor(200, 200, 200);
    const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    doc.text(dateStr, pageWidth - margin - 45, 13);
    doc.text(`${qaPairs.length} Q&A Pairs`, pageWidth - margin - 45, 20);

    yPosition = 50;

    // Render Initial PDF Analysis if present
    if (initialAnalysis) {
      // Parse the initial analysis content for sections
      const content = initialAnalysis.content;
      const lines = content.split('\n');

      let i = 0;
      let lastWasHeading = false;

      while (i < lines.length) {
        const line = lines[i].trim();

        if (!line) {
          i++;
          continue;
        }

        checkNewPage(15);

        // Check if line is a major heading (Document Summary, Detailed Analysis, Key Points)
        // Match both with ## prefix and without (plain text)
        const isMajorHeading = line.match(/^(##\s*)?(Document Summary|Detailed Analysis|Key Points):?$/i);

        // Check if line is any heading (starts with ##)
        const isHeading = line.startsWith('##');

        if (isMajorHeading) {
          // Major section headings - more prominent
          const headingText = line.replace(/^#+\s*/, '').replace(/:$/, '').trim();

          // Add extra space before heading (except first one)
          if (yPosition > 50) {
            yPosition += 8;
          }

          doc.setFontSize(12);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(0, 0, 0);
          doc.text(headingText, margin, yPosition);
          yPosition += 12; // More space after major headings
          lastWasHeading = true;
          i++;
        }
        else if (isHeading) {
          // Regular headings
          const headingText = line.replace(/^#+\s*/, '').trim();

          if (yPosition > 50 && !lastWasHeading) {
            yPosition += 6;
          }

          doc.setFontSize(10);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(20, 20, 20);
          doc.text(headingText, margin, yPosition);
          yPosition += 9;
          lastWasHeading = true;
          i++;
        }
        // Check for bold text pattern: **text**
        else if (line.includes('**')) {
          const boldText = line.replace(/\*\*/g, '');
          doc.setFontSize(9);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(40, 40, 40);
          doc.text(boldText, margin, yPosition);
          yPosition += 7;
          lastWasHeading = false;
          i++;
        }
        // Regular content - handle bullet points and paragraphs
        else {
          // Collect paragraph lines until we hit empty line or heading
          let paragraph = line;
          i++;

          while (i < lines.length && lines[i].trim() && !lines[i].startsWith('##') && !lines[i].includes('**')) {
            paragraph += ' ' + lines[i].trim();
            i++;
          }

          // Render paragraph
          doc.setFontSize(9);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(50, 50, 50);

          // Check if it's a bullet point
          const isBullet = paragraph.match(/^[-•\*]\s/);
          const textToRender = isBullet ? paragraph.replace(/^[-•\*]\s/, '') : paragraph;
          const indent = isBullet ? margin + 5 : margin;
          const textWidth = isBullet ? maxWidth - 8 : maxWidth - 2;

          const wrappedLines = doc.splitTextToSize(textToRender, textWidth);

          wrappedLines.forEach((wrappedLine: string, idx: number) => {
            if (checkNewPage(5)) {
              // Continue on new page
            }

            // Add bullet for first line if it's a bullet point
            if (isBullet && idx === 0) {
              doc.text('•', margin + 2, yPosition);
            }

            doc.text(wrappedLine, indent, yPosition);
            yPosition += 5;
          });

          yPosition += 3; // More space after paragraph
          lastWasHeading = false;
        }
      }

      // Sources for initial analysis with URLs
      if (initialAnalysis.references && initialAnalysis.references.length > 0) {
        yPosition += 10;
        checkNewPage(20);

        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text('Sources', margin, yPosition);
        yPosition += 8;

        doc.setFontSize(8);
        initialAnalysis.references.forEach((ref, idx) => {
          checkNewPage(20);

          // Reference number and title
          const refTitle = cleanText(ref.title);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(40, 40, 40);
          doc.text(`[${idx + 1}]`, margin, yPosition);

          doc.setFont('helvetica', 'normal');
          doc.setTextColor(60, 60, 60);
          const titleLines = doc.splitTextToSize(refTitle, maxWidth - 10);
          titleLines.forEach((line: string, lineIdx: number) => {
            if (checkNewPage(5)) {
              // Continue on new page
            }
            doc.text(line, margin + 8, yPosition);
            if (lineIdx < titleLines.length - 1) {
              yPosition += 4;
            }
          });
          yPosition += 5;

          // Reference URL
          doc.setFont('helvetica', 'italic');
          doc.setTextColor(80, 80, 180);
          const urlLines = doc.splitTextToSize(ref.url, maxWidth - 10);
          urlLines.forEach((line: string) => {
            if (checkNewPage(5)) {
              // Continue on new page
            }
            doc.text(line, margin + 8, yPosition);
            yPosition += 4;
          });

          yPosition += 5; // Space between sources
        });
      }

      // Separator before Q&A section - Professional line
      yPosition += 10;
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.3);
      doc.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 15;

      // Q&A Section Header if there are Q&A pairs
      if (qaPairs.length > 0) {
        checkNewPage(15);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text('QUESTIONS & ANSWERS', margin, yPosition);

        // Subtle underline
        doc.setDrawColor(180, 180, 180);
        doc.setLineWidth(0.5);
        doc.line(margin, yPosition + 2, margin + 75, yPosition + 2);

        yPosition += 12;
      }
    }

    // Q&A Pairs with structured formatting
    qaPairs.forEach((pair, index) => {
      const qNumber = index + 1;

      // Calculate required space
      const questionLines = doc.splitTextToSize(pair.question, maxWidth - 10);
      const answerLines = doc.splitTextToSize(pair.answer, maxWidth - 10);
      const requiredSpace = 20 + (questionLines.length * 5) + (answerLines.length * 5);

      checkNewPage(requiredSpace);

      // Question Label - Professional minimal style
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text(`Q${qNumber}`, margin, yPosition);

      // Question Text
      doc.setTextColor(50, 50, 50);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      questionLines.forEach((line: string) => {
        doc.text(line, margin + 10, yPosition);
        yPosition += 5;
      });

      yPosition += 4;

      // Answer Label
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text(`A${qNumber}`, margin, yPosition);

      // Answer Text
      doc.setTextColor(50, 50, 50);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      answerLines.forEach((line: string) => {
        if (checkNewPage(5)) {
          // Continue on new page
        }
        doc.text(line, margin + 10, yPosition);
        yPosition += 5;
      });

      // References
      if (pair.references && pair.references.length > 0) {
        yPosition += 3;
        checkNewPage(15);

        doc.setFontSize(8);
        doc.setFont('helvetica', 'italic');
        doc.setTextColor(100, 100, 100);
        doc.text('References:', margin + 10, yPosition);
        yPosition += 5;

        doc.setFont('helvetica', 'normal');
        pair.references.forEach((ref) => {
          checkNewPage(10);

          const refTitle = cleanText(ref.title);
          doc.setTextColor(110, 110, 110);
          doc.text(`  ${refTitle}`, margin + 12, yPosition);
          yPosition += 4;
        });
      }

      // Separator line - subtle
      yPosition += 6;
      doc.setDrawColor(220, 220, 220);
      doc.setLineWidth(0.3);
      doc.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 10;
    });

    // Footer on last page
    doc.setFontSize(8);
    doc.setFont('helvetica', 'italic');
    doc.setTextColor(156, 163, 175);
    const footerText = `This report was generated by ${SITE_CONFIG.name}`;
    doc.text(footerText, pageWidth / 2, pageHeight - 10, { align: 'center' });

    // Save the PDF
    const filename = `${SITE_CONFIG.name}-conversation-${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(filename);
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
          <Sparkles className="w-5 h-5 text-gray-500" strokeWidth={2} />
          <div className="flex-1">
            <h2 className="text-xl font-display font-bold" style={{ color: COLORS.textPrimary }}>
              {agentName}
            </h2>
            <p className="text-sm font-inter" style={{ color: COLORS.textSecondary }}>
              Ask me anything about your PDF
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* Search button */}
            {!showSearch && (
              <button
                onClick={handleSearchOpen}
                className="p-2 rounded-lg transition-all text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                title="Search in chat"
              >
                <Search className="w-5 h-5" strokeWidth={2} />
              </button>
            )}

            {/* Three-dot menu dropdown */}
            <div className="relative" ref={menuDropdownRef}>
              <button
                onClick={() => setShowMenuDropdown(!showMenuDropdown)}
                className="p-2 rounded-lg transition-all text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                title="Menu"
              >
                <MoreVertical className="w-5 h-5" strokeWidth={2} />
              </button>

              {/* Dropdown Menu */}
              {showMenuDropdown && (
                <div className="absolute right-0 mt-2 w-52 bg-white border rounded-lg shadow-lg z-50 overflow-hidden" style={{ borderColor: COLORS.border }}>
                  {/* Toggle PDF - Most frequently used */}
                  {onTogglePDF && (
                    <button
                      onClick={() => {
                        onTogglePDF();
                        setShowMenuDropdown(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {showPDF ? (
                        <>
                          <PanelLeftOpen className="w-4 h-4" strokeWidth={2} />
                          <span className="font-inter">Hide PDF</span>
                        </>
                      ) : (
                        <>
                          <FileText className="w-4 h-4" strokeWidth={2} />
                          <span className="font-inter">Show PDF</span>
                        </>
                      )}
                    </button>
                  )}

                  {/* Prompt Enhancer */}
                  <button
                    onClick={() => {
                      setShowPromptEnhancer(true);
                      setShowMenuDropdown(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors ${onTogglePDF ? 'border-t' : ''}`}
                    style={{ borderColor: onTogglePDF ? COLORS.border : undefined }}
                  >
                    <Sparkles className="w-4 h-4" strokeWidth={2} />
                    <span className="font-inter">Enhance Prompt</span>
                  </button>

                  {/* Export Chat */}
                  {messages.length > 0 && (
                    <button
                      onClick={() => {
                        exportChatToPDF();
                        setShowMenuDropdown(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-t"
                      style={{ borderColor: COLORS.border }}
                    >
                      <Download className="w-4 h-4" strokeWidth={2} />
                      <span className="font-inter">Export Chat to PDF</span>
                    </button>
                  )}

                  {/* End Session */}
                  {onBackHome && (
                    <button
                      onClick={() => {
                        handleEndSession();
                        setShowMenuDropdown(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors border-t"
                      style={{ borderColor: COLORS.border }}
                    >
                      <LogOut className="w-4 h-4" strokeWidth={2} />
                      <span className="font-inter">End Session</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search Bar - Appears when search is active */}
        {showSearch && (
          <div className="mt-3 flex items-center gap-2 bg-white border rounded-lg p-2 shadow-sm" style={{ borderColor: COLORS.border }}>
            <Search className="w-4 h-4 text-gray-500 flex-shrink-0 ml-1" strokeWidth={2} />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search in chat..."
              className="flex-1 text-sm font-inter bg-transparent border-0 focus:outline-none focus:ring-0"
              style={{ color: COLORS.textPrimary }}
            />
            {searchMatches.length > 0 && (
              <>
                <div className="flex items-center gap-1 text-xs text-gray-600 font-inter px-2 border-l border-gray-200">
                  <span className="font-medium">{currentMatchIndex + 1}</span>
                  <span>of</span>
                  <span className="font-medium">{searchMatches.length}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={handleSearchPrev}
                    className="p-1.5 rounded hover:bg-gray-100 transition-colors"
                    title="Previous match"
                  >
                    <ChevronUp className="w-4 h-4 text-gray-600" strokeWidth={2} />
                  </button>
                  <button
                    onClick={handleSearchNext}
                    className="p-1.5 rounded hover:bg-gray-100 transition-colors"
                    title="Next match"
                  >
                    <ChevronDown className="w-4 h-4 text-gray-600" strokeWidth={2} />
                  </button>
                </div>
              </>
            )}
            <button
              onClick={handleSearchClose}
              className="p-1.5 rounded hover:bg-gray-100 transition-colors flex-shrink-0 mr-1"
              title="Close search"
            >
              <X className="w-4 h-4 text-gray-600" strokeWidth={2} />
            </button>
          </div>
        )}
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
                    ? 'bg-gray-100 border border-gray-200'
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
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          p: ({ children }) => {
                            if (typeof children === 'string') {
                              // Find position of this text in original message
                              const position = message.content.indexOf(children);
                              return <p>{highlightText(children, index, position >= 0 ? position : 0)}</p>;
                            }
                            return <p>{children}</p>;
                          },
                          li: ({ children }) => {
                            if (typeof children === 'string') {
                              const position = message.content.indexOf(children);
                              return <li>{highlightText(children, index, position >= 0 ? position : 0)}</li>;
                            }
                            return <li>{children}</li>;
                          },
                          span: ({ children }) => {
                            if (typeof children === 'string') {
                              const position = message.content.indexOf(children);
                              return highlightText(children, index, position >= 0 ? position : 0);
                            }
                            return <span>{children}</span>;
                          },
                          strong: ({ children }) => {
                            if (typeof children === 'string') {
                              const position = message.content.indexOf(children);
                              return <strong>{highlightText(children, index, position >= 0 ? position : 0)}</strong>;
                            }
                            return <strong>{children}</strong>;
                          },
                          em: ({ children }) => {
                            if (typeof children === 'string') {
                              const position = message.content.indexOf(children);
                              return <em>{highlightText(children, index, position >= 0 ? position : 0)}</em>;
                            }
                            return <em>{children}</em>;
                          },
                        }}
                      >
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <>
                      {(() => {
                        // Parse the message to extract actual message without PDF text
                        let displayContent = message.content;
                        let startPosition = 0;

                        if (message.content.startsWith('Regarding this text from the PDF:\n"')) {
                          const contentParts = message.content.split('\n\n');
                          if (contentParts.length >= 2) {
                            displayContent = contentParts.slice(1).join('\n\n');
                            // Calculate where this text starts in the original message
                            startPosition = message.content.indexOf(displayContent);
                          }
                        }

                        return (
                          <p className="text-sm font-inter whitespace-pre-wrap leading-relaxed">
                            {highlightText(displayContent, index, startPosition)}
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
                  ? 'bg-gray-600 hover:bg-gray-700'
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

      {/* End Session Modal */}
      <EndSessionModal
        isOpen={showEndSessionModal}
        onClose={() => setShowEndSessionModal(false)}
        onConfirm={handleEndSessionConfirm}
      />

      {/* Prompt Enhancer Modal */}
      <PromptEnhancerModal
        isOpen={showPromptEnhancer}
        onClose={() => setShowPromptEnhancer(false)}
      />
    </div>
  );
}
