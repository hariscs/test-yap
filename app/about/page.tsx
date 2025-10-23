'use client';

import { useRouter } from 'next/navigation';
import { COLORS, SITE_CONFIG } from '@/lib/constants';

export default function AboutPage() {
  const router = useRouter();

  return (
    <main
      className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="max-w-4xl mx-auto">
        <h1
          className="text-4xl md:text-5xl font-bold mb-8 text-center"
          style={{ color: COLORS.secondary }}
        >
          About {SITE_CONFIG.name}
        </h1>

        <div
          className="rounded-xl shadow-lg p-8 mb-8"
          style={{ backgroundColor: COLORS.white }}
        >
          <h2
            className="text-2xl font-semibold mb-4"
            style={{ color: COLORS.secondary }}
          >
            Our Mission
          </h2>
          <p className="mb-4 text-lg" style={{ color: COLORS.textSecondary }}>
            {SITE_CONFIG.tagline}
          </p>
          <p className="mb-4" style={{ color: COLORS.textSecondary }}>
            {SITE_CONFIG.description}
          </p>
          <p style={{ color: COLORS.textSecondary }}>
            We believe that documents should be interactive, accessible, and easy to
            understand. Our AI-powered tools help you get the most out of your PDFs,
            whether you are reviewing legal contracts, analyzing research papers, or
            extracting data from invoices.
          </p>
        </div>

        <div
          className="rounded-xl shadow-lg p-8 mb-8"
          style={{ backgroundColor: COLORS.white }}
        >
          <h2
            className="text-2xl font-semibold mb-6"
            style={{ color: COLORS.secondary }}
          >
            What We Offer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div
                className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: COLORS.gray100 }}
              >
                <svg
                  className="w-6 h-6"
                  style={{ color: COLORS.primary }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <div>
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ color: COLORS.secondary }}
                >
                  AI-Powered Analysis
                </h3>
                <p style={{ color: COLORS.textSecondary }}>
                  Advanced AI understands your documents and provides intelligent,
                  context-aware responses instantly.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div
                className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: COLORS.gray100 }}
              >
                <svg
                  className="w-6 h-6"
                  style={{ color: COLORS.primary }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </div>
              <div>
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ color: COLORS.secondary }}
                >
                  Specialized Tools
                </h3>
                <p style={{ color: COLORS.textSecondary }}>
                  Purpose-built tools for legal documents, academic papers, invoices, and
                  more specific use cases.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div
                className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: COLORS.gray100 }}
              >
                <svg
                  className="w-6 h-6"
                  style={{ color: COLORS.primary }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <div>
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ color: COLORS.secondary }}
                >
                  Privacy First
                </h3>
                <p style={{ color: COLORS.textSecondary }}>
                  Your documents are processed securely and not stored permanently on our
                  servers. Your data stays yours.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div
                className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: COLORS.gray100 }}
              >
                <svg
                  className="w-6 h-6"
                  style={{ color: COLORS.primary }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                  />
                </svg>
              </div>
              <div>
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ color: COLORS.secondary }}
                >
                  Easy to Use
                </h3>
                <p style={{ color: COLORS.textSecondary }}>
                  Simple, intuitive interface that anyone can use without technical
                  knowledge or training.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="rounded-xl shadow-lg p-8 mb-8"
          style={{ backgroundColor: COLORS.white }}
        >
          <h2
            className="text-2xl font-semibold mb-6"
            style={{ color: COLORS.secondary }}
          >
            Why Choose {SITE_CONFIG.name}?
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <svg
                className="w-6 h-6 flex-shrink-0 mt-0.5"
                style={{ color: COLORS.accent }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <h4 className="font-semibold mb-1" style={{ color: COLORS.textPrimary }}>
                  No Software Installation Required
                </h4>
                <p className="text-sm" style={{ color: COLORS.textSecondary }}>
                  Everything works directly in your browser. No downloads, no setup hassle.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <svg
                className="w-6 h-6 flex-shrink-0 mt-0.5"
                style={{ color: COLORS.accent }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <h4 className="font-semibold mb-1" style={{ color: COLORS.textPrimary }}>
                  Real-Time Processing
                </h4>
                <p className="text-sm" style={{ color: COLORS.textSecondary }}>
                  Get instant answers and insights from your documents without waiting.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <svg
                className="w-6 h-6 flex-shrink-0 mt-0.5"
                style={{ color: COLORS.accent }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <h4 className="font-semibold mb-1" style={{ color: COLORS.textPrimary }}>
                  Support for All Document Types
                </h4>
                <p className="text-sm" style={{ color: COLORS.textSecondary }}>
                  From contracts to research papers, we handle all types of PDF documents.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="rounded-xl p-8 text-center"
          style={{
            backgroundColor: COLORS.primary,
            backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%)'
          }}
        >
          <h2
            className="text-3xl font-bold mb-4"
            style={{ color: COLORS.white }}
          >
            Ready to Get Started?
          </h2>
          <p className="mb-6 text-lg" style={{ color: COLORS.white, opacity: 0.9 }}>
            Join thousands of users who trust {SITE_CONFIG.name} with their documents.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="px-8 py-3 rounded-lg font-semibold transition-all"
              style={{
                backgroundColor: COLORS.white,
                color: COLORS.primary,
              }}
              onClick={() => router.push('/')}
            >
              Try It Now
            </button>
            <button
              className="px-8 py-3 rounded-lg font-semibold transition-all"
              style={{
                backgroundColor: 'transparent',
                color: COLORS.white,
                border: `2px solid ${COLORS.white}`,
              }}
              onClick={() => router.push('/contact')}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
