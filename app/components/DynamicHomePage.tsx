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

// Feature flags
const UPLOAD_ENABLED = process.env.NEXT_PUBLIC_UPLOAD_ENABLED === 'true';
const ENABLE_AUTH = process.env.NEXT_PUBLIC_ENABLE_AUTH === 'true';
const ENABLE_DAILY_LIMITS = process.env.NEXT_PUBLIC_ENABLE_DAILY_LIMITS === 'true';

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

  // Load tool configuration on mount
  useEffect(() => {
    const config = getToolConfigClient();
    setToolConfig(config);

    // Store tool config in sessionStorage for chat page
    sessionStorage.setItem('toolConfigId', config.id);
  }, []);

  // Check for daily limit flag from chat page redirect
  useEffect(() => {
    const dailyLimitReached = sessionStorage.getItem('dailyLimitReached');
    const resetTime = sessionStorage.getItem('limitResetTime');

    if (dailyLimitReached === 'true') {
      setLimitType('daily');
      if (resetTime) {
        setLimitDetails({ resetTime });
      }
      setShowLimitModal(true);

      // Clear the flags
      sessionStorage.removeItem('dailyLimitReached');
      sessionStorage.removeItem('limitResetTime');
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
      sessionStorage.setItem('pdfFileName', uploadedFile.name);
      sessionStorage.setItem('pdfFileSize', uploadedFile.size.toString());
      sessionStorage.setItem('pdfFileData', fileData);
      sessionStorage.setItem('pdfText', pdfText);

      // Store user info only if auth is enabled and user exists
      if (ENABLE_AUTH && user) {
        sessionStorage.setItem('userId', user.uid);
        sessionStorage.setItem('userEmail', user.email || '');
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
      if (!sessionStorage.getItem('userId')) {
        sessionStorage.setItem('userId', user.uid);
      }
      if (!sessionStorage.getItem('userEmail')) {
        sessionStorage.setItem('userEmail', user.email || '');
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

  return (
    <>
      {/* Structured Data for SEO */}
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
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

        {/* Features Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-gradient-to-b from-white via-purple-50/30 to-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4" style={{ color: COLORS.textPrimary }}>
                Why Choose {toolConfig.name}?
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {toolConfig.features.map((feature, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-purple-200 hover:-translate-y-2"
                >
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-50/0 to-blue-50/0 group-hover:from-purple-50/50 group-hover:to-blue-50/50 rounded-3xl transition-all duration-500"></div>

                  <div className="relative z-10">
                    {feature.icon && (
                      <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-500">
                        {feature.icon}
                      </div>
                    )}
                    <h3 className="font-display font-bold text-xl mb-3 group-hover:text-purple-700 transition-colors duration-300" style={{ color: COLORS.textPrimary }}>
                      {feature.title}
                    </h3>
                    <p className="font-inter text-base leading-relaxed" style={{ color: COLORS.textSecondary }}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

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
