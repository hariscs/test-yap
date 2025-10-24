import type { Metadata } from "next";
import Link from "next/link";
import { Home, Compass } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: `404 - Page Not Found | ${SITE_CONFIG.name}`,
  description: `Oops! The page you're looking for doesn't exist. Navigate back to ${SITE_CONFIG.name} to chat with your PDF documents using AI.`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16" style={{ backgroundColor: 'var(--bg-page)' }}>
        <div className="max-w-2xl w-full text-center">
          {/* 404 Illustration */}
          <div className="mb-12">
            <div className="inline-block relative">
              <div className="text-[120px] md:text-[180px] font-bold leading-none select-none" style={{
                background: `linear-gradient(135deg, var(--primary), var(--primary-dark))`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                404
              </div>
              <div className="absolute -top-4 -right-4 md:-top-6 md:-right-6">
                <div className="rounded-full p-3 md:p-4" style={{ backgroundColor: 'var(--bg-accent)' }}>
                  <Compass className="w-8 h-8 md:w-12 md:h-12" style={{ color: 'var(--primary)' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Message */}
          <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Page Not Found
          </h1>
          <p className="text-lg md:text-xl mb-10" style={{ color: 'var(--text-secondary)' }}>
            It seems like you&apos;re lost.<br />
            Don&apos;t worry, let&apos;s get you back on track.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              href="/"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white rounded-xl transition-all duration-200 transform hover:-translate-y-0.5 group"
              style={{ backgroundColor: 'var(--primary)', boxShadow: 'var(--shadow-lg)' }}
            >
              <Home className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              Back to Home
            </Link>

            <Link
              href="/how-it-works"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-200 transform hover:-translate-y-0.5 group"
              style={{
                color: 'var(--primary)',
                backgroundColor: 'var(--bg-card)',
                border: '2px solid var(--primary)',
                boxShadow: 'var(--shadow-lg)'
              }}
            >
              <Compass className="mr-2 w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
              Learn More
            </Link>
          </div>

          {/* Additional Help */}
          <div className="mt-12 pt-8" style={{ borderTop: '1px solid var(--bg-accent)' }}>
            <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
              Looking for something specific?
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/how-it-works"
                className="text-sm hover:underline transition-colors"
                style={{ color: 'var(--primary)' }}
              >
                How It Works
              </Link>
              <span style={{ color: 'var(--bg-accent)' }}>•</span>
              <Link
                href="/contact"
                className="text-sm hover:underline transition-colors"
                style={{ color: 'var(--primary)' }}
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </main>
  );
}
