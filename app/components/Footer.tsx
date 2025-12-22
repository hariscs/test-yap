'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Linkedin, Mail, Instagram, Youtube } from 'lucide-react';
import { SITE_CONFIG, COLORS, LEGAL_PAGES } from '@/lib/constants';
import { useEffect, useState } from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [currentSubdomain, setCurrentSubdomain] = useState<string>('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hostname = window.location.hostname;
      const parts = hostname.split('.');

      // Check if we're on a subdomain (not localhost or www)
      if (hostname.includes('localhost')) {
        // For localhost development: legal.localhost:3000
        const subdomain = parts[0];
        if (subdomain !== 'localhost' && subdomain !== 'www') {
          setCurrentSubdomain(subdomain);
        }
      } else {
        // For production: legal.yappdf.ai
        if (parts.length > 2 && parts[0] !== 'www') {
          setCurrentSubdomain(parts[0]);
        }
      }
    }
  }, []);

  return (
    <footer className="relative mt-auto overflow-hidden">
      {/* Gradient Background */}
<div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"></div>

      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-blue-400 rounded-2xl blur-md opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <Image
                  src={SITE_CONFIG.logo}
                  alt={SITE_CONFIG.name}
                  width={48}
                  height={48}
                  className="rounded-2xl relative z-10 shadow-lg"
                />
              </div>
              <span className="text-2xl font-display font-bold text-white">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="text-gray-400 mb-4 max-w-md leading-relaxed font-display">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-gray-500 text-sm max-w-md leading-relaxed mb-6">
              Transform your PDFs into intelligent conversations. Upload any document and get instant AI-powered insights.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/110608040"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:scale-110 hover:border-purple-400/50"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-gray-400" />
              </a>
              <a
                href="https://www.instagram.com/yappdf_ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:scale-110 hover:border-purple-400/50"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-gray-400" />
              </a>
              <a
                href="https://x.com/yappdf_ai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:scale-110 hover:border-purple-400/50"
                aria-label="X (Twitter)"
              >
                <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@yappdf_ai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:scale-110 hover:border-purple-400/50"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4 text-gray-400" />
              </a>
              <a
                href="https://tiktok.com/@yappdf_ai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:scale-110 hover:border-purple-400/50"
                aria-label="TikTok"
              >
                <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>
              <a
                href="/contact"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:scale-110 hover:border-purple-400/50"
                aria-label="Email"
              >
                <Mail className="w-4 h-4 text-gray-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Articles
                </Link>
              </li>
            </ul>
          </div>

          {/* All Tools */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              All Tools
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://legal.yappdf.ai"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Legal Clause Finder
                </a>
              </li>
              <li>
                <a
                  href="https://medical.yappdf.ai"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Medical Document Analyzer
                </a>
              </li>
              <li>
                <a
                  href="https://finance.yappdf.ai"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Finance Document Analyzer
                </a>
              </li>
              <li>
                <a
                  href="https://resume.yappdf.ai"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Resume Optimizer
                </a>
              </li>
              <li>
                <a
                  href="https://property.yappdf.ai"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Property Document Analyzer
                </a>
              </li>
              <li>
                <a
                  href="https://insurance.yappdf.ai"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Insurance Document Analyzer
                </a>
              </li>
              <li>
                <a
                  href="https://education.yappdf.ai"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Education Document Analyzer
                </a>
              </li>
              <li>
                <a
                  href="https://business.yappdf.ai"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Business Document Analyzer
                </a>
              </li>
              <li>
                <a
                  href="https://invoice.yappdf.ai"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Invoice Data Extractor
                </a>
              </li>
              <li>
                <a
                  href="https://compliance.yappdf.ai"
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Compliance Document Analyzer
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-white mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href={LEGAL_PAGES.privacy}
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href={LEGAL_PAGES.terms}
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href={LEGAL_PAGES.disclaimer}
                  className="text-gray-400 hover:text-white transition-colors text-sm font-display inline-flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
</div>
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500 font-display">
              © {currentYear} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Made with</span>
              <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
              <span>and AI</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
