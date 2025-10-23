'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SITE_CONFIG, COLORS } from '@/lib/constants';

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        backgroundColor: COLORS.white,
        borderColor: COLORS.border,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
           
            <span
              className="text-2xl font-bold"
              style={{ color: COLORS.primary }}
            >
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/#tools"
              className="font-medium transition-colors"
              style={{ color: COLORS.textSecondary }}
            >
              Tools
            </Link>
            <Link
              href="/pricing"
              className="font-medium transition-colors"
              style={{ color: COLORS.textSecondary }}
            >
              Pricing
            </Link>
            <Link
              href="/about"
              className="font-medium transition-colors"
              style={{ color: COLORS.textSecondary }}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="font-medium transition-colors"
              style={{ color: COLORS.textSecondary }}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg transition-colors"
            style={{
              color: COLORS.textPrimary,
            }}
            aria-label="Toggle menu"
          >
            <svg
              className={`w-6 h-6 transition-transform duration-300 ${
                isMenuOpen ? 'rotate-90' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div
            className="py-4 space-y-4 border-t"
            style={{ borderColor: COLORS.border }}
          >
            <Link
              href="/#tools"
              className="block font-medium transition-colors"
              style={{ color: COLORS.textSecondary }}
              onClick={() => setIsMenuOpen(false)}
            >
              Tools
            </Link>
            <Link
              href="/pricing"
              className="block font-medium transition-colors"
              style={{ color: COLORS.textSecondary }}
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/about"
              className="block font-medium transition-colors"
              style={{ color: COLORS.textSecondary }}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block font-medium transition-colors"
              style={{ color: COLORS.textSecondary }}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
