'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Menu, X } from 'lucide-react';
import { SITE_CONFIG, COLORS } from '@/lib/constants';

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-gray-200'
          : 'bg-white/60 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-blue-400 rounded-2xl blur-md opacity-0 group-hover:opacity-50 transition-opacity"></div>
              <Image
                src={SITE_CONFIG.logo}
                alt={SITE_CONFIG.name}
                width={48}
                height={48}
                className="rounded-2xl relative z-10 transform group-hover:scale-105 transition-transform shadow-lg"
              />
            </div>
            <div className="hidden sm:block">
              <span className="text-2xl font-display font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                {SITE_CONFIG.name}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className="px-4 py-2 rounded-xl font-medium font-display text-sm transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
              style={{ color: COLORS.textSecondary }}
            >
              Home
            </Link>
            <Link
              href="/how-it-works"
              className="px-4 py-2 rounded-xl font-medium font-display text-sm transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
              style={{ color: COLORS.textSecondary }}
            >
              How It Works
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 rounded-xl font-medium font-display text-sm transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
              style={{ color: COLORS.textSecondary }}
            >
              Contact
            </Link>

            {/* CTA Button */}
            <Link
              href="/"
              className="ml-4 px-6 py-2.5 rounded-xl font-semibold font-display text-sm text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Try Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-xl transition-colors hover:bg-gray-100"
            style={{
              color: COLORS.textPrimary,
            }}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="pt-4 space-y-2">
            <Link
              href="/"
              className="block px-4 py-3 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
              style={{ color: COLORS.textSecondary }}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/how-it-works"
              className="block px-4 py-3 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
              style={{ color: COLORS.textSecondary }}
              onClick={() => setIsMenuOpen(false)}
            >
              How It Works
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-3 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
              style={{ color: COLORS.textSecondary }}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>

            {/* Mobile CTA */}
            <Link
              href="/"
              className="block mt-4 px-6 py-3 rounded-xl font-semibold font-display text-center text-white bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" />
                Try Now
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
