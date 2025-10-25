'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Script from 'next/script';
import UploadBox from './components/UploadBox';
import ToolCard from './components/ToolCard';
import ProcessingModal from './components/ProcessingModal';
import AuthModal from './components/AuthModal';
import LimitModal from './components/LimitModal';
import { SITE_CONFIG, TOOL_TYPES, COLORS, GRADIENTS } from '@/lib/constants';
import { useAuth } from '@/lib/contexts/AuthContext';
import { validatePDF } from '@/lib/pdfHelper';

export default function Home() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [initialQuestion, setInitialQuestion] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalStage, setModalStage] = useState<'uploading' | 'processing' | 'complete'>('uploading');
  const [modalProgress, setModalProgress] = useState(0);

  // Auth and limit modals
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [limitType, setLimitType] = useState<'daily' | 'fileSize' | 'pageCount'>('daily');
  const [limitDetails, setLimitDetails] = useState<{
    fileSize?: number;
    pageCount?: number;
    resetTime?: string;
  }>({});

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

  const handleFileUpload = async (uploadedFile: File) => {
    // Check if user is authenticated
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    // Validate PDF constraints (2MB, 3 pages)
    const validation = await validatePDF(uploadedFile);

    if (!validation.valid) {
      // Show appropriate limit modal
      if (validation.details?.fileSize && validation.details.fileSize > validation.details.maxFileSize) {
        setLimitType('fileSize');
        setLimitDetails({
          fileSize: validation.details.fileSize,
        });
      } else if (validation.details?.pageCount && validation.details.pageCount > validation.details.maxPages) {
        setLimitType('pageCount');
        setLimitDetails({
          pageCount: validation.details.pageCount,
        });
      }
      setShowLimitModal(true);
      return;
    }

    setFile(uploadedFile);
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

  const handleStartChat = async () => {
    if (!file) {
      alert('Please upload a PDF file');
      return;
    }

    // Convert file to base64 for sessionStorage
    const reader = new FileReader();
    reader.onload = () => {
      const base64String = reader.result?.toString().split(',')[1];

      // Store file data in sessionStorage
      sessionStorage.setItem('pdfFileName', file.name);
      sessionStorage.setItem('pdfFileSize', file.size.toString());
      sessionStorage.setItem('pdfFileData', base64String || '');
      // Initial question is optional now
      if (initialQuestion.trim()) {
        sessionStorage.setItem('initialQuestion', initialQuestion);
      }

      // Navigate to chat page
      router.push('/chat');
    };
    reader.readAsDataURL(file);
  };

  const tools = Object.values(TOOL_TYPES);

  // Structured Data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": SITE_CONFIG.name,
    "description": SITE_CONFIG.description,
    "url": SITE_CONFIG.url,
    "applicationCategory": "BusinessApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "ratingCount": "1250"
    },
    "featureList": [
      "AI-powered PDF chat",
      "Document analysis",
      "Legal document analyzer",
      "Resume reviewer",
      "Invoice extractor",
      "Academic paper simplifier"
    ]
  };

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How does YapPDF.ai work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Upload any PDF document and our AI analyzes it instantly. You can then ask questions about the content and get intelligent, conversational responses based on your document."
        }
      },
      {
        "@type": "Question",
        "name": "What types of documents can I analyze?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can analyze legal documents, academic papers, invoices, resumes, policies, contracts, and any other PDF document. We have specialized AI tools for different document types."
        }
      },
      {
        "@type": "Question",
        "name": "Is my data secure?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, your documents are processed securely and we don't store your PDFs permanently. Your privacy and data security are our top priorities."
        }
      }
    ]
  };

  return (
    <>
      {/* Structured Data for SEO */}
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Script
        id="faq-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-semibold text-green-700">
                  100% Free - No Credit Card
                </span>
              </div>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${GRADIENTS.badgeBg} border border-purple-200`}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                </span>
                <span className={`text-sm font-semibold bg-gradient-to-r ${GRADIENTS.badgeText} bg-clip-text text-transparent`}>
                  Powered by Advanced AI
                </span>
              </div>
            </div>

            <h1
              className="text-5xl md:text-7xl font-display font-black mb-6 leading-tight tracking-tight"
              style={{ color: COLORS.textPrimary }}
            >
              <span className="sr-only">AI-Powered PDF Chat - </span>
              Your PDFs,
              <br />
              <span className={`bg-gradient-to-r ${GRADIENTS.primary} bg-clip-text text-transparent`}>
                Now Conversational
              </span>
            </h1>
            <p
              className="text-xl md:text-2xl mb-6 font-display font-semibold"
              style={{ color: COLORS.textSecondary }}
            >
              {SITE_CONFIG.tagline}
            </p>
            <p
              className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-inter mb-8"
              style={{ color: COLORS.textSecondary }}
            >
              Transform any document into an intelligent conversation. Upload, ask, and get instant AI-powered insights.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium">No Credit Card Required</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="font-medium">100% Secure & Private</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="font-medium">Instant Results</span>
              </div>
            </div>
          </div>

          {/* Upload Box */}
          <div
            className="rounded-2xl shadow-2xl p-8 mb-6 border backdrop-blur-sm"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              borderColor: COLORS.border
            }}
          >
            <UploadBox onFileUpload={handleFileUpload} />

            {file && !showModal && (
              <div className="mt-6">
                <div className="flex items-center justify-center gap-2 animate-fade-in">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p
                    className="text-sm font-medium"
                    style={{ color: COLORS.accent }}
                  >
                    PDF loaded: {file.name}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Start Conversation Button - Shows after file is uploaded */}
          {file && !showModal && (
            <div className="animate-fade-in">
              <button
                onClick={handleStartChat}
                className={`w-full text-lg font-display font-bold py-5 rounded-xl text-white bg-gradient-to-r ${GRADIENTS.primaryLight} hover:${GRADIENTS.primaryDark} transition-all hover:scale-105 shadow-2xl hover:shadow-purple-500/50 flex items-center justify-center gap-3`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                Start Conversation
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Tools Grid Section */}
      <section
        id="tools"
        className="py-20 px-4 sm:px-6 lg:px-8 relative"
        style={{ backgroundColor: COLORS.gray50 }}
        aria-labelledby="tools-heading"
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <header className="text-center mb-16">
            {/* Section Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 border border-indigo-200 mb-6">
              <svg className="w-4 h-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z"/>
              </svg>
              <span className="text-sm font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Specialized AI Tools
              </span>
            </div>

            <h2
              id="tools-heading"
              className="text-4xl md:text-5xl font-display font-black mb-6 tracking-tight"
              style={{ color: COLORS.secondary }}
            >
              Intelligence That
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"> Understands</span>
            </h2>
            <p
              className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-inter"
              style={{ color: COLORS.textSecondary }}
            >
              Purpose-built AI models trained for specific document types. Each tool understands the nuances and delivers precision results.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <div
                key={tool.subdomain}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ToolCard
                  name={tool.name}
                  description={tool.description}
                  url={tool.url}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="rounded-3xl p-12 backdrop-blur-sm bg-white/10 border border-white/20 shadow-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 border border-white/30 mb-6">
              <span className="text-sm font-semibold text-white">
                🚀 Join thousands of users
              </span>
            </div>

            <h2
              className="text-4xl md:text-5xl font-display font-black mb-4 text-white leading-tight tracking-tight"
            >
              Transform Your Document
              <br />
              Workflow Today
            </h2>
            <p
              className="text-lg md:text-xl mb-8 text-white/90 max-w-2xl mx-auto font-inter"
            >
              Upload any document and unlock instant AI-powered insights. No training required.
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-10 py-5 text-lg font-bold rounded-xl transition-all hover:scale-105 shadow-xl hover:shadow-2xl"
              style={{
                backgroundColor: COLORS.white,
                color: COLORS.primary,
              }}
            >
              Get Started Free →
            </button>
          </div>
        </div>
      </section>

      {/* Processing Modal */}
      <ProcessingModal
        isOpen={showModal}
        stage={modalStage}
        progress={modalProgress}
      />

      {/* Auth Modal - Requires sign-in before upload */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />

      {/* Limit Modal - Shows when limits are exceeded */}
      <LimitModal
        isOpen={showLimitModal}
        limitType={limitType}
        fileSize={limitDetails.fileSize}
        pageCount={limitDetails.pageCount}
        resetTime={limitDetails.resetTime}
        onClose={() => setShowLimitModal(false)}
      />
    </main>
    </>
  );
}
