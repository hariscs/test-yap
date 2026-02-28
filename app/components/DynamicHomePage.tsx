'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Script from 'next/script';
import UploadBox from './UploadBox';
import ProcessingModal from './ProcessingModal';
import AuthModal from './AuthModal';
import LimitModal from './LimitModal';
import ComingSoonModal from './ComingSoonModal';
import { COLORS, GRADIENTS } from '@/lib/constants';
import { useAuth } from '@/lib/contexts/AuthContext';
import { validatePDF } from '@/lib/pdfHelper';
import { extractPDFText } from '@/lib/pdfExtractor';
import { getToolConfigClient, getOtherTools, type ToolConfig } from '@/lib/toolConfigs';
import { checkUserUsageLimit } from '@/lib/usageTracking';
import { safeGetItem, safeSetItem, safeRemoveItem } from '@/lib/safeStorage';

// Feature flags
const UPLOAD_ENABLED = process.env.NEXT_PUBLIC_UPLOAD_ENABLED === 'true';
const ENABLE_AUTH = process.env.NEXT_PUBLIC_ENABLE_AUTH === 'true';
const ENABLE_DAILY_LIMITS = process.env.NEXT_PUBLIC_ENABLE_DAILY_LIMITS === 'true';

// Feature Icon Component
function FeatureIcon({ icon }: { icon: string }) {
  const iconClass = "w-8 h-8 text-purple-600";

  const icons: Record<string, React.ReactNode> = {
    'lightning': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    'chat': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    'brain': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    'shield': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    'search': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    'document-text': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    'warning': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    'heart': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    'chart': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    'lock': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    'folder': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
      </svg>
    ),
    'calculator': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    'eye': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    'tag': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
      </svg>
    ),
    'layout': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    'star': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    'users': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    'clipboard': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    'check-circle': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    'x-circle': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    'document-check': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    'book': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    'annotation': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
      </svg>
    ),
    'list': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    'building': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    'currency': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    'calendar': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    'table': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    'puzzle': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
    'clipboard-check': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    'flag': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
      </svg>
    ),
    'refresh': (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  };

  return icons[icon] || icons['document-text'];
}

export default function DynamicHomePage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [toolConfig, setToolConfig] = useState<ToolConfig | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalStage, setModalStage] = useState<'uploading' | 'processing' | 'complete'>('uploading');
  const [modalProgress, setModalProgress] = useState(0);

  // Auth and limit modals
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [showComingSoonModal, setShowComingSoonModal] = useState(false);
  const [limitType, setLimitType] = useState<'daily' | 'fileSize' | 'pageCount'>('daily');
  const [limitDetails, setLimitDetails] = useState<{
    fileSize?: number;
    pageCount?: number;
    resetTime?: string;
  }>({});

  // Store pending file for retry after authentication
  const [pendingFile, setPendingFile] = useState<File | null>(null);

  // Store selected file (after validation, waiting for user to click Start Conversation)
  const [file, setFile] = useState<File | null>(null);

  // Loading state for Start Conversation button
  const [isStartingConversation, setIsStartingConversation] = useState(false);

  // FAQ accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Load tool configuration on mount
  useEffect(() => {
    const config = getToolConfigClient();
    setToolConfig(config);

    // Store tool config in sessionStorage for chat page
    safeSetItem('toolConfigId', config.id);
  }, []);

  // Check for daily limit flag from chat page redirect
  useEffect(() => {
    const dailyLimitReached = safeGetItem('dailyLimitReached');
    const resetTime = safeGetItem('limitResetTime');

    if (dailyLimitReached === 'true') {
      setLimitType('daily');
      if (resetTime) {
        setLimitDetails({ resetTime });
      }
      setShowLimitModal(true);

      // Clear the flags
      safeRemoveItem('dailyLimitReached');
      safeRemoveItem('limitResetTime');
    }
  }, []);

  // Auto-retry file processing after user signs in
  useEffect(() => {
    if (user && pendingFile && !loading) {
      // User just signed in and we have a pending file
      setShowAuthModal(false);
      // Small delay to ensure modal closes smoothly
      setTimeout(async () => {
        // Process the file fully (this will handle validation, limits, and sessionStorage)
        await handleFileUpload(pendingFile);
        setPendingFile(null);
      }, 300);
    }
  }, [user, pendingFile, loading]);

  const handleFileUpload = async (uploadedFile: File) => {
    // STEP 1: Check if user is authenticated (only if auth is enabled)
    if (ENABLE_AUTH && !user) {
      // Store the file for retry after sign-in
      setPendingFile(uploadedFile);
      setShowAuthModal(true);
      return;
    }

    // STEP 2: Check daily usage limit BEFORE any file processing (only if limits are enabled)
    if (ENABLE_DAILY_LIMITS && user) {
      const usageCheck = await checkUserUsageLimit(
        user.uid,
        user.email || '',
        toolConfig?.id || 'general'
      );

      if (!usageCheck.canProceed) {
        setLimitType('daily');
        setLimitDetails({ resetTime: usageCheck.resetTime });
        setShowLimitModal(true);
        return;
      }
    }

    // STEP 3: Show uploading modal and start file processing
    setShowModal(true);
    setModalStage('uploading');
    setModalProgress(0);

    try {
      // Validate PDF constraints (2MB, 3 pages)
      setModalProgress(20);
      const validation = await validatePDF(uploadedFile);

      if (!validation.valid) {
        // Hide modal and show limit modal
        setShowModal(false);

        if (validation.details?.fileSize && validation.details.fileSize > validation.details.maxFileSize) {
          setLimitType('fileSize');
          setLimitDetails({ fileSize: validation.details.fileSize });
        } else if (validation.details?.pageCount && validation.details.pageCount > validation.details.maxPages) {
          setLimitType('pageCount');
          setLimitDetails({ pageCount: validation.details.pageCount });
        }
        setShowLimitModal(true);
        return;
      }

      // Extract PDF text and show progress
      setModalProgress(40);
      const pdfText = await extractPDFText(uploadedFile);
      setModalProgress(70);

      // Convert file to base64 for sessionStorage
      const reader = new FileReader();
      const fileDataPromise = new Promise<string>((resolve) => {
        reader.onloadend = () => {
          const base64 = (reader.result as string).split(',')[1];
          resolve(base64);
        };
        reader.readAsDataURL(uploadedFile);
      });

      const fileData = await fileDataPromise;
      setModalProgress(90);

      // Store file data in sessionStorage for chat page
      safeSetItem('pdfFileName', uploadedFile.name);
      safeSetItem('pdfFileSize', uploadedFile.size.toString());
      safeSetItem('pdfFileData', fileData);
      safeSetItem('pdfText', pdfText);

      // Store user info only if auth is enabled and user exists
      if (ENABLE_AUTH && user) {
        safeSetItem('userId', user.uid);
        safeSetItem('userEmail', user.email || '');
      }

      setModalProgress(100);

      // Small delay to show 100% completion
      await new Promise(resolve => setTimeout(resolve, 500));

      // Hide modal and show Start Conversation button
      setShowModal(false);
      setFile(uploadedFile);

    } catch (error: any) {
      console.error('Upload error:', error);
      setShowModal(false);
      alert(error.message || 'Failed to process PDF. Please try again.');
    }
  };

  const handleStartConversation = () => {
    // Check for file (always required)
    if (!file) {
      alert('Please upload a file first.');
      return;
    }

    // Check for user only if auth is enabled
    if (ENABLE_AUTH && !user) {
      alert('Please sign in to continue.');
      return;
    }

    // Show loading state
    setIsStartingConversation(true);

    // Store user info only if auth is enabled and user exists
    if (ENABLE_AUTH && user) {
      if (!safeGetItem('userId')) {
        safeSetItem('userId', user.uid);
      }
      if (!safeGetItem('userEmail')) {
        safeSetItem('userEmail', user.email || '');
      }
    }

    // Navigate to chat page using Next.js router (client-side navigation)
    router.push('/chat');
  };


  // Loading state
  if (!toolConfig) {
    return (
      <div className="flex items-center justify-center h-screen" style={{ backgroundColor: COLORS.background }}>
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent mb-4"></div>
          <p className="text-lg font-display text-gray-700">Loading...</p>
        </div>
      </div>
    );
  }

  // Structured Data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": toolConfig.name,
    "description": toolConfig.description,
    "url": `https://${toolConfig.subdomain === 'general' ? '' : toolConfig.subdomain + '.'}yappdf.ai`,
    "applicationCategory": "BusinessApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  // FAQ Schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Is this a free PDF analyzer with no signup required?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, it is a completely free AI PDF analyzer tool with no signup required. Upload and chat with files up to 2MB and 3 pages instantly. We believe everyone should have access to AI-powered document analysis regardless of budget."
        }
      },
      {
        "@type": "Question",
        "name": "Is AI safe for document analysis? What about data privacy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, when done right. We use cloud-based PDF analysis with strong security. Files are processed in isolated sessions with encrypted transmission. Documents are never stored permanently or shared. Session data clears automatically when you close your browser."
        }
      },
      {
        "@type": "Question",
        "name": "What is the difference between text-based and scanned PDF files?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Text-based PDFs contain selectable text you can highlight and copy. Scanned PDFs are images of documents without selectable text. Our tool works best with text-based files as we can extract text from PDF accurately."
        }
      },
      {
        "@type": "Question",
        "name": "How can I summarize large PDF documents quickly?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Upload your file and ask for a summary. Common questions include: Summarize this document, What are the key points, Explain the main findings, or What are the conclusions. Our AI reads the complete content and provides instant, accurate summaries."
        }
      }
    ]
  };

  // HowTo Schema for SEO
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Chat with PDF Using AI",
    "description": "Learn how to upload and analyze PDF documents using AI-powered document analysis in 3 simple steps",
    "step": [
      {
        "@type": "HowToStep",
        "name": "Upload Your File",
        "text": "Drag and drop or click to browse. Free tier supports files up to 2MB and 3 pages.",
        "position": 1
      },
      {
        "@type": "HowToStep",
        "name": "AI Processing",
        "text": "Our system analyzes your document using natural language processing and extracts text accurately for intelligent Q&A.",
        "position": 2
      },
      {
        "@type": "HowToStep",
        "name": "Ask Questions",
        "text": "Enter the chat interface and ask anything. Get instant answers with relevant information and source references.",
        "position": 3
      }
    ],
    "totalTime": "PT15S"
  };

  return (
    <>
      {/* Structured Data for SEO */}
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* FAQ Schema for SEO */}
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* HowTo Schema for SEO */}
      <Script
        id="howto-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      <main
        className="min-h-screen pt-16 relative overflow-hidden"
        style={{ backgroundColor: COLORS.background }}
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute top-20 left-10 w-72 h-72 bg-gradient-to-br ${GRADIENTS.orbPurple} rounded-full blur-3xl animate-float`}></div>
          <div className={`absolute top-40 right-10 w-96 h-96 bg-gradient-to-br ${GRADIENTS.orbBlue} rounded-full blur-3xl animate-float-delayed`}></div>
          <div className={`absolute bottom-20 left-1/2 w-80 h-80 bg-gradient-to-br ${GRADIENTS.orbIndigo} rounded-full blur-3xl animate-float-slow`}></div>
        </div>

        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Logo and Tagline */}
            <div className="text-center mb-12">
              {/* Free Tier Badge */}
              <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 shadow-sm">
                  <span className="font-semibold text-green-700 text-sm">100% Free - No Credit Card</span>
                </div>
              </div>

              {/* Main Title */}
              <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl mb-6 leading-tight">
                <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {toolConfig.heroTitle}
                </span>
              </h1>

              {/* Subtitle */}
              <p className="font-inter text-xl sm:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed" style={{ color: COLORS.textSecondary }}>
                {toolConfig.heroSubtitle}
              </p>

              {/* Tagline */}
              <p className="font-inter text-lg italic mb-8" style={{ color: COLORS.textSecondary }}>
                "{toolConfig.tagline}"
              </p>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-6 mb-8 text-sm font-medium" style={{ color: COLORS.textSecondary }}>
                {toolConfig.trustBadges.map((badge, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Upload Section */}
            <div className="max-w-2xl mx-auto">
              <UploadBox
                onFileUpload={handleFileUpload}
                isFeatureEnabled={UPLOAD_ENABLED}
                onComingSoonClick={() => setShowComingSoonModal(true)}
              />

              {/* Show file success and Start Conversation button after upload */}
              {file && !showModal && (
                <div className="mt-6 space-y-4 animate-fade-in">
                  {/* File Success Message */}
                  <div className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm font-medium" style={{ color: COLORS.accent }}>
                      PDF loaded: {file.name}
                    </p>
                  </div>

                  {/* Start Conversation Button */}
                  <div className="flex justify-center">
                    <button
                      onClick={handleStartConversation}
                      disabled={isStartingConversation}
                      className={`group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-2xl shadow-lg transition-all duration-300 flex items-center gap-3 ${
                        isStartingConversation
                          ? 'opacity-80 cursor-not-allowed'
                          : 'hover:shadow-xl transform hover:scale-105'
                      }`}
                    >
                      {isStartingConversation ? (
                        <>
                          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span className="text-lg">Starting...</span>
                        </>
                      ) : (
                        <>
                          <span className="text-lg">Start Conversation</span>
                          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="relative z-10 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border-t border-gray-200"></div>
          </div>
        </div>

        {/* Features Section - Why Choose */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16">
              {/* Left Side - Title and Description */}
              <div className="lg:w-5/12 mb-12 lg:mb-0 text-center lg:text-left">
                <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm mb-4">
                  Trusted by Thousands of Users
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6" style={{ color: COLORS.textPrimary }}>
                  Why Choose {toolConfig.name}?
                </h2>
                <p className="font-inter text-lg leading-relaxed" style={{ color: COLORS.textSecondary }}>
                  YapPDF.ai uses advanced artificial intelligence to analyze your PDF and present information in a simple, understandable way.
                </p>
              </div>

              {/* Right Side - 4 Feature Boxes */}
              <div className="lg:w-7/12">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {toolConfig.features.map((feature, index) => (
                    <div
                      key={index}
                      className="group p-6 rounded-2xl border border-gray-200 bg-white hover:border-purple-300 hover:shadow-lg transition-all duration-300"
                    >
                      {/* Icon without background */}
                      <div className="mb-4">
                        <FeatureIcon icon={feature.icon} />
                      </div>

                      {/* Content */}
                      <h3 className="font-display font-bold text-lg mb-2 group-hover:text-purple-700 transition-colors" style={{ color: COLORS.textPrimary }}>
                        {feature.title}
                      </h3>
                      <p className="font-inter text-sm leading-relaxed" style={{ color: COLORS.textSecondary }}>
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 md:p-10 text-white">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl md:text-4xl font-bold mb-1">100%</div>
                  <div className="text-purple-100 text-sm">Completely Free</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold mb-1">10+</div>
                  <div className="text-purple-100 text-sm">AI Tools</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold mb-1">256-bit</div>
                  <div className="text-purple-100 text-sm">SSL Encryption</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold mb-1">0</div>
                  <div className="text-purple-100 text-sm">Data Stored</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="relative z-10 bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border-t border-gray-200"></div>
          </div>
        </div>

        {/* About YapPDF.ai - Long Form Content Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            {/* How It Works - Left/Right Layout */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16 mb-20">
              {/* Left Side - Title and Description */}
              <div className="lg:w-5/12 mb-12 lg:mb-0 text-center lg:text-left">
                <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm mb-4">
                  Simple 3-Step Process
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6" style={{ color: COLORS.textPrimary }}>
                  How YapPDF.ai Works
                </h2>
                <p className="font-inter text-lg leading-relaxed" style={{ color: COLORS.textSecondary }}>
                  Using YapPDF.ai takes only a few seconds. The process is designed to be simple and intuitive.
                </p>
              </div>

              {/* Right Side - 3 Steps */}
              <div className="lg:w-7/12">
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 font-bold text-lg flex items-center justify-center flex-shrink-0">1</div>
                    <div>
                      <h4 className="font-display font-bold text-base mb-2" style={{ color: COLORS.textPrimary }}>Upload Your File</h4>
                      <p className="font-inter text-sm" style={{ color: COLORS.textSecondary }}>Drag and drop or click to browse. Free tier supports files up to 2MB and 3 pages.</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 font-bold text-lg flex items-center justify-center flex-shrink-0">2</div>
                    <div>
                      <h4 className="font-display font-bold text-base mb-2" style={{ color: COLORS.textPrimary }}>AI Processing</h4>
                      <p className="font-inter text-sm" style={{ color: COLORS.textSecondary }}>Our system analyzes your document using natural language processing and extracts text accurately for intelligent Q&A.</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 font-bold text-lg flex items-center justify-center flex-shrink-0">3</div>
                    <div>
                      <h4 className="font-display font-bold text-base mb-2" style={{ color: COLORS.textPrimary }}>Ask Questions</h4>
                      <p className="font-inter text-sm" style={{ color: COLORS.textSecondary }}>Enter the chat interface and ask anything. Get instant answers with relevant information and source references.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sub-section Divider */}
            <div className="my-16 sm:my-20">
              <div className="max-w-xs mx-auto">
                <div className="border-t border-gray-300"></div>
              </div>
            </div>

            {/* Who Benefits - Left/Right Layout (Reversed) */}
            <div className="flex flex-col lg:flex-row-reverse lg:items-center lg:gap-16">
              {/* Left Side - Title and Description */}
              <div className="lg:w-5/12 mb-12 lg:mb-0 text-center lg:text-left">
                <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm mb-4">
                  Built for Everyone
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6" style={{ color: COLORS.textPrimary }}>
                  Who Benefits
                </h2>
                <p className="font-inter text-lg leading-relaxed" style={{ color: COLORS.textSecondary }}>
                  YapPDF.ai is designed for anyone who works with documents regularly. If you use PDFs, this tool saves time.
                </p>
              </div>

              {/* Right Side - Benefits Grid */}
              <div className="lg:w-7/12">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: 'Students', desc: 'Quickly understand research papers, textbooks, and academic articles' },
                    { title: 'Professionals', desc: 'Extract key information from business reports and documentation' },
                    { title: 'Legal Teams', desc: 'Locate specific clauses in contracts and legal documents' },
                    { title: 'Medical Staff', desc: 'Understand patient reports and clinical documents' },
                    { title: 'Business Owners', desc: 'Analyze invoices, proposals, and compliance documents' },
                    { title: 'Everyone', desc: 'Anyone working with PDFs can save time getting answers faster' },
                  ].map((item, idx) => (
                    <div key={idx} className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm hover:border-purple-300 hover:shadow-md transition-all duration-300">
                      <h4 className="font-display font-bold text-sm mb-1 text-purple-700">{item.title}</h4>
                      <p className="font-inter text-sm" style={{ color: COLORS.textSecondary }}>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sub-section Divider */}
            <div className="my-16 sm:my-20">
              <div className="max-w-xs mx-auto">
                <div className="border-t border-gray-300"></div>
              </div>
            </div>

            {/* Specialized Tools - Left/Right Layout */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16">
              {/* Left Side - Title and Description */}
              <div className="lg:w-5/12 mb-12 lg:mb-0 text-center lg:text-left">
                <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm mb-4">
                  10+ Specialized Tools
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6" style={{ color: COLORS.textPrimary }}>
                 Free AI Tools for Every Document Type
                </h2>
                <p className="font-inter text-lg leading-relaxed" style={{ color: COLORS.textSecondary }}>
                  Each tool is designed for a specific type of document, helping users extract insights quickly without technical knowledge or manual searching.
                </p>
              </div>

              {/* Right Side - Tools List */}
              <div className="lg:w-7/12">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: 'Legal Clause Finder', desc: 'Identify termination clauses, liability terms, and indemnification provisions', subdomain: 'legal' },
                    { name: 'Medical Document Analyzer', desc: 'Translate medical terminology and understand lab results', subdomain: 'medical' },
                    { name: 'Finance Document Analyzer', desc: 'Categorize expenses and highlight anomalies in statements', subdomain: 'finance' },
                    { name: 'Resume Optimizer', desc: 'Get keyword suggestions and ATS optimization tips', subdomain: 'resume' },
                    { name: 'Property Document Analyzer', desc: 'Extract owner details and risk clauses from real estate docs', subdomain: 'property' },
                    { name: 'Insurance Document Analyzer', desc: 'Highlight coverage details, exclusions, and claims', subdomain: 'insurance' },
                    { name: 'Education Document Analyzer', desc: 'Summarize academic papers and analyze grades', subdomain: 'education' },
                    { name: 'Business Document Analyzer', desc: 'Extract KPIs and action items from reports', subdomain: 'business' },
                    { name: 'Invoice Data Extractor', desc: 'Pull vendor information, amounts, and dates', subdomain: 'invoice' },
                    { name: 'Compliance Document Analyzer', desc: 'Identify missing clauses and regulatory requirements', subdomain: 'compliance' },
                  ].map((tool, idx) => {
                    const toolUrl = typeof window !== 'undefined' && window.location.hostname.includes('localhost')
                      ? `http://${tool.subdomain}.localhost:3000`
                      : `https://${tool.subdomain}.yappdf.ai`;

                    return (
                      <a
                        key={idx}
                        href={toolUrl}
                        className="flex items-center gap-3 bg-white rounded-lg p-4 border border-gray-200 shadow-sm hover:border-purple-300 hover:shadow-md transition-all duration-200 group"
                      >
                        <div className="w-2 h-2 rounded-full bg-purple-500 flex-shrink-0 group-hover:bg-purple-600"></div>
                        <div className="flex-1 min-w-0">
                          <span className="font-display font-bold text-sm group-hover:text-purple-700 transition-colors" style={{ color: COLORS.textPrimary }}>{tool.name}</span>
                        </div>
                        <svg className="w-4 h-4 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sub-section Divider */}
            <div className="my-16 sm:my-20">
              <div className="max-w-xs mx-auto">
                <div className="border-t border-gray-300"></div>
              </div>
            </div>

            {/* Privacy & Security - Left/Right Layout (Reversed) */}
            <div className="flex flex-col lg:flex-row-reverse lg:items-center lg:gap-16">
              {/* Left Side - Title and Description */}
              <div className="lg:w-5/12 mb-12 lg:mb-0 text-center lg:text-left">
                <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm mb-4">
                  Your Data is Safe
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6" style={{ color: COLORS.textPrimary }}>
                  Privacy and Security
                </h2>
                <p className="font-inter text-lg leading-relaxed" style={{ color: COLORS.textSecondary }}>
                  Your privacy is important. Files are handled using encrypted connections, processed securely, with no permanent storage of PDF content.
                </p>
              </div>

              {/* Right Side - Security Features */}
              <div className="lg:w-7/12">
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      'Documents processed in your browser session only',
                      'Not stored on servers after session ends',
                      'Encrypted connections secure data transmission',
                      'Content never shared, sold, or used for training',
                      'Each session isolated from other users',
                      'Data automatically cleared when session ends',
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-purple-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="font-inter text-sm" style={{ color: COLORS.textSecondary }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sub-section Divider */}
            <div className="my-16 sm:my-20">
              <div className="max-w-xs mx-auto">
                <div className="border-t border-gray-300"></div>
              </div>
            </div>

            {/* Practical Use Cases - Left/Right Layout */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16">
              {/* Left Side - Title and Description */}
              <div className="lg:w-5/12 mb-12 lg:mb-0 text-center lg:text-left">
                <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm mb-4">
                  Real-World Examples
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6" style={{ color: COLORS.textPrimary }}>
                  Practical Use Cases
                </h2>
                <p className="font-inter text-lg leading-relaxed" style={{ color: COLORS.textSecondary }}>
                  See how professionals, students, and businesses use YapPDF.ai to understand documents faster and with less effort.
                </p>
              </div>

              {/* Right Side - Use Cases */}
              <div className="lg:w-7/12">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: 'Research Analysis', desc: 'A student uploads a research paper and asks "What is the main thesis?" to quickly understand key insights to prepare for class.' },
                    { title: 'Contract Review', desc: 'A business owner uploads a vendor contract and asks about payment terms and cancellation policy.' },
                    { title: 'Medical Understanding', desc: 'A patient uploads lab results and asks questions in plain language to understand the numbers.' },
                    { title: 'Resume Optimization', desc: 'A job seeker uploads their resume and receives actionable feedback on missing keywords.' },
                  ].map((useCase, idx) => (
                    <div key={idx} className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:border-purple-300 hover:shadow-md transition-all duration-300">
                      <h4 className="font-display font-bold text-base mb-2 text-purple-700">{useCase.title}</h4>
                      <p className="font-inter text-sm leading-relaxed" style={{ color: COLORS.textSecondary }}>{useCase.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="relative z-10 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border-t border-gray-200"></div>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-start lg:gap-16">
              {/* Left Side - Title and Description */}
              <div className="lg:w-5/12 mb-12 lg:mb-0 text-center lg:text-left lg:sticky lg:top-24">
                <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm mb-4">
                  Got Questions?
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6" style={{ color: COLORS.textPrimary }}>
                  Frequently Asked Questions
                </h2>
                <p className="font-inter text-lg leading-relaxed" style={{ color: COLORS.textSecondary }}>
                  Everything you need to know about using YapPDF.ai. Can't find the answer you're looking for? Feel free to reach out to us.
                </p>
              </div>

              {/* Right Side - Accordion FAQs */}
              <div className="lg:w-7/12">
                <div className="space-y-3">
                  {[
                    {
                      question: 'Is this a free PDF analyzer with no signup required?',
                      answer: 'Yes, it is a completely free AI PDF analyzer tool with no signup required. Upload and chat with files up to 2MB and 3 pages instantly. We believe everyone should have access to AI-powered document analysis regardless of budget.'
                    },
                    {
                      question: 'Is AI safe for document analysis? What about data privacy?',
                      answer: 'Yes, when done right. We use cloud-based PDF analysis with strong security. Files are processed in isolated sessions with encrypted transmission. Documents are never stored permanently or shared. Session data clears automatically when you close your browser. For highly sensitive documents, consult your organization\'s policies before uploading.'
                    },
                    {
                      question: 'What is the difference between text-based and scanned PDF files?',
                      answer: 'Text-based PDFs contain selectable text you can highlight and copy. Scanned PDFs are images of documents without selectable text. Our tool works best with text-based files as we can extract text from PDF accurately. For scanned documents, the accuracy of AI PDF tools depends on image quality and OCR capabilities.'
                    },
                    {
                      question: 'How does PDF data extraction work? Is it accurate?',
                      answer: 'Our system uses natural language processing to extract text accurately from your document. The AI reads the complete content and builds a semantic understanding. Accuracy is high for well-formatted files, but complex layouts or formatting may occasionally cause misinterpretation. Always verify critical information against the original.'
                    },
                    {
                      question: 'Can I upload PDF and get summary on mobile devices?',
                      answer: 'Yes, fully responsive and mobile-friendly. Works seamlessly on smartphones, tablets, and desktops. The interface adjusts to your screen size automatically. Upload files from device storage, cloud apps, or email attachments. No app installation required - runs entirely in your browser.'
                    },
                    {
                      question: 'Is this AI tool for confidential documents safe to use?',
                      answer: 'Yes, for general business and legal document analysis. Files are processed in isolated sessions with encrypted connections and never stored permanently. However, for highly classified documents or those with specific regulatory requirements, consult your organization\'s data handling policies first.'
                    },
                    {
                      question: 'How can I summarize large PDF documents quickly?',
                      answer: 'Upload your file and ask for a summary. Common questions include: "Summarize this document", "What are the key points?", "Explain the main findings", or "What are the conclusions?" Our AI reads the complete content and provides instant, accurate summaries tailored to your specific questions.'
                    },
                    {
                      question: 'Do I need an account? Is this a no signup PDF analyzer?',
                      answer: 'No account required. This is a true no signup PDF analyzer - upload and start chatting instantly without providing any personal information. One of the best AI PDF tools online for quick, anonymous document analysis.'
                    },
                    {
                      question: 'What makes this different from other best AI PDF tools online?',
                      answer: 'Unlike traditional readers that only display content, we understand your document using AI-powered PDF analysis. Unlike basic search functions that find keywords, our system comprehends context with natural language processing for documents. We also offer specialized tools for legal contracts, medical reports, financial statements, and more.'
                    },
                    {
                      question: 'What are common problems with PDF analysis and how do you solve them?',
                      answer: 'Common problems include: slow processing (we process in 5-15 seconds), poor accuracy with complex PDFs (we use advanced extraction), difficulty with scanned documents (we explain limitations), and security concerns (isolated sessions, encrypted transmission). Our AI handles complex document structures better than basic tools.'
                    },
                  ].map((faq, idx) => (
                    <div
                      key={idx}
                      className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                        className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-gray-100 transition-colors gap-3"
                      >
                        <h3 className="font-display font-bold text-sm sm:text-base" style={{ color: COLORS.textPrimary }}>
                          {faq.question}
                        </h3>
                        <svg
                          className={`w-5 h-5 text-purple-600 flex-shrink-0 transition-transform duration-300 ${openFaqIndex === idx ? 'rotate-180' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ${openFaqIndex === idx ? 'max-h-[500px]' : 'max-h-0'}`}
                      >
                        <p className="px-4 sm:px-6 pb-4 sm:pb-5 font-inter text-sm leading-relaxed" style={{ color: COLORS.textSecondary }}>
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="relative z-10 bg-gradient-to-br from-purple-50/50 to-blue-50/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border-t border-gray-200"></div>
          </div>
        </div>

        {/* Other Tools Section */}
        {(() => {
          const otherTools = getOtherTools(toolConfig.id);
          return otherTools.length > 0 ? (
            <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10 bg-gradient-to-br from-purple-50/50 to-blue-50/50">
              <div className="max-w-6xl mx-auto">
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-center mb-4" style={{ color: COLORS.textPrimary }}>
                  Explore Other YapPDF Tools
                </h2>
                <p className="font-inter text-lg text-center mb-12 max-w-2xl mx-auto" style={{ color: COLORS.textSecondary }}>
                  Discover our specialized AI-powered PDF tools designed for specific use cases
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {otherTools.map((tool) => {
                    const toolUrl = tool.subdomain === 'www' || tool.subdomain === 'general'
                      ? typeof window !== 'undefined' && window.location.hostname.includes('localhost')
                        ? 'http://localhost:3000'
                        : 'https://yappdf.ai'
                      : typeof window !== 'undefined' && window.location.hostname.includes('localhost')
                        ? `http://${tool.subdomain}.localhost:3000`
                        : `https://${tool.subdomain}.yappdf.ai`;

                    return (
                      <a
                        key={tool.id}
                        href={toolUrl}
                        className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-purple-100 hover:border-purple-300 group"
                      >
                        <h3 className="font-display font-bold text-xl mb-3 group-hover:text-purple-600 transition-colors" style={{ color: COLORS.textPrimary }}>
                          {tool.name}
                        </h3>
                        <p className="font-inter text-sm mb-4 italic" style={{ color: COLORS.textSecondary }}>
                          {tool.tagline}
                        </p>
                        <p className="font-inter text-sm" style={{ color: COLORS.textSecondary }}>
                          {tool.description}
                        </p>
                        <div className="mt-4 inline-flex items-center gap-2 text-purple-600 font-semibold text-sm group-hover:gap-3 transition-all">
                          Explore Tool
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </section>
          ) : null;
        })()}

        {/* Modals */}
        <ProcessingModal
          isOpen={showModal}
          stage={modalStage}
          progress={modalProgress}
        />

        <AuthModal
          isOpen={showAuthModal}
          onClose={() => {
            setShowAuthModal(false);
            setPendingFile(null); // Clear pending file if user cancels
          }}
        />

        <LimitModal
          isOpen={showLimitModal}
          onClose={() => setShowLimitModal(false)}
          limitType={limitType}
          {...limitDetails}
        />

        <ComingSoonModal
          isOpen={showComingSoonModal}
          onClose={() => setShowComingSoonModal(false)}
          toolName={toolConfig.name}
        />
      </main>
    </>
  );
}
