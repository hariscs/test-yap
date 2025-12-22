'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Menu, X, LogOut, User, AlertCircle, Zap, Shield, FileText, AlertTriangle, ChevronDown, Scale, Stethoscope, DollarSign, FileUser, Home, Umbrella, GraduationCap, Building2, Receipt, CheckCircle } from 'lucide-react';
import { SITE_CONFIG, COLORS } from '@/lib/constants';
import { useAuth } from '@/lib/contexts/AuthContext';
import { useUsageStats } from '@/lib/hooks/useUsageStats';

// Feature flags from environment variables
const ENABLE_AUTH = process.env.NEXT_PUBLIC_ENABLE_AUTH === 'true';
const ENABLE_DAILY_LIMITS = process.env.NEXT_PUBLIC_ENABLE_DAILY_LIMITS === 'true';

export default function NavBar() {
  const { user, loading, signInWithGoogle, signOut } = useAuth();
  const { currentTool, isLoading: usageLoading } = useUsageStats();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showSignOutModal, setShowSignOutModal] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSignIn = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error('Sign in error:', error);
    }
  };

  const handleSignOutClick = () => {
    setShowSignOutModal(true);
    setIsProfileOpen(false);
  };

  const confirmSignOut = async () => {
    try {
      await signOut();
      setShowSignOutModal(false);

      // Refresh the page to reset all state
      if (typeof window !== 'undefined') {
        window.location.reload();
      }
    } catch (error) {
      console.error('Sign out error:', error);
      setShowSignOutModal(false);
    }
  };

  const cancelSignOut = () => {
    setShowSignOutModal(false);
  };

  return (
    <>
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
              
            {/* Tools Dropdown */}
            <div className="relative group">
              <span
                className="px-4 py-2 rounded-xl font-medium font-display text-sm transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 cursor-pointer flex items-center gap-1"
                style={{ color: COLORS.textSecondary }}
              >
                All Tools
                
              </span>

              <div className="absolute top-full left-1/2 transform -translate-x-1/2 pt-1 w-[600px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="bg-white rounded-xl shadow-2xl border border-gray-200 py-4">
                  <div className="grid grid-cols-2 gap-2 px-4">
                    <div className="space-y-1">
                      <a
                        href="https://legal.yappdf.ai"
                        className="block px-2 py-2 text-sm text-gray-700 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 transition-colors rounded-lg whitespace-nowrap"
                      >
                        Legal Clause Finder
                      </a>
                      <a
                        href="https://medical.yappdf.ai"
                        className="block px-2 py-2 text-sm text-gray-700 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 transition-colors rounded-lg whitespace-nowrap"
                      >
                        Medical Document Analyzer
                      </a>
                      <a
                        href="https://finance.yappdf.ai"
                        className="block px-2 py-2 text-sm text-gray-700 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 transition-colors rounded-lg whitespace-nowrap"
                      >
                        Finance Document Analyzer
                      </a>
                      <a
                        href="https://resume.yappdf.ai"
                        className="block px-2 py-2 text-sm text-gray-700 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 transition-colors rounded-lg whitespace-nowrap"
                      >
                        Resume Optimizer
                      </a>
                      <a
                        href="https://property.yappdf.ai"
                        className="block px-2 py-2 text-sm text-gray-700 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 transition-colors rounded-lg whitespace-nowrap"
                      >
                        Property Document Analyzer
                      </a>
                    </div>
                    
                    {/* Right Column */}
                    <div className="space-y-1">
                      <a
                        href="https://insurance.yappdf.ai"
                        className="block px-2 py-2 text-sm text-gray-700 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 transition-colors rounded-lg whitespace-nowrap"
                      >
                        Insurance Document Analyzer
                      </a>
                      <a
                        href="https://education.yappdf.ai"
                        className="block px-2 py-2 text-sm text-gray-700 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 transition-colors rounded-lg whitespace-nowrap"
                      >
                        Education Document Analyzer
                      </a>
                      <a
                        href="https://business.yappdf.ai"
                        className="block px-2 py-2 text-sm text-gray-700 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 transition-colors rounded-lg whitespace-nowrap"
                      >
                        Business Document Analyzer
                      </a>
                      <a
                        href="https://invoice.yappdf.ai"
                        className="block px-2 py-2 text-sm text-gray-700 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 transition-colors rounded-lg whitespace-nowrap"
                      >
                        Invoice Data Extractor
                      </a>
                      <a
                        href="https://compliance.yappdf.ai"
                        className="block px-2 py-2 text-sm text-gray-700 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 transition-colors rounded-lg whitespace-nowrap"
                      >
                        Compliance Document Analyzer
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Link
              href="/about"
              className="px-4 py-2 rounded-xl font-medium font-display text-sm transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
              style={{ color: COLORS.textSecondary }}
            >
              About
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
            <Link
              href="/articles"
              className="px-4 py-2 rounded-xl font-medium font-display text-sm transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
              style={{ color: COLORS.textSecondary }}
            >
              Articles
            </Link>


              { 
                <div className="relative group">
                  <span
                    className="px-4 py-2 rounded-xl font-medium font-display text-sm transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 cursor-pointer"
                    style={{ color: COLORS.textSecondary }}
                  >
                    Legal
                  </span>

                  <div className="absolute top-full left-0 pt-1 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="bg-white rounded-xl shadow-2xl border border-gray-200 py-2">
                      <Link
                        href="/privacy"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 transition-colors"
                      >
                     
                        Privacy Policy
                      </Link>
                      <Link
                        href="/terms"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 transition-colors"
                      >
                    
                        Terms of Service
                      </Link>
                      <Link
                        href="/disclaimer"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 transition-colors"
                      >
                    
                        Disclaimer
                      </Link>
                    </div>
                  </div>
                </div>
              }
            {ENABLE_AUTH && !loading && (
              <>
                {user ? (
                  /* User Profile Dropdown */
                  <div className="relative ml-4" ref={profileRef}>
                    <button
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 transition-all"
                      aria-label="User menu"
                    >
                      {user.photoURL ? (
                        <Image
                          src={user.photoURL}
                          alt={user.displayName || 'User'}
                          width={40}
                          height={40}
                          className="w-10 h-10 rounded-full border-2 border-purple-500 hover:border-purple-600 transition-all"
                          unoptimized
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-semibold">
                          {user.displayName?.[0] || user.email?.[0] || 'U'}
                        </div>
                      )}
                    </button>

                    {/* Dropdown Menu */}
                    {isProfileOpen && (
                      <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 animate-fade-in">
                        {/* User Info */}
                        <div className="px-2 py-2 border-b border-gray-100">
                          <p className="text-sm font-semibold text-gray-900 truncate">
                            {user.displayName || 'User'}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            {user.email}
                          </p>
                        </div>

                        {/* Daily Usage - Current Tool Only */}
                        {ENABLE_DAILY_LIMITS && !usageLoading && currentTool && (
                          <div className="px-2 py-2 border-b border-gray-100">
                            {currentTool.remainingToday === 0 ? (
                              // Limit Reached
                              <div className="flex items-center gap-2 p-3 bg-red-50 rounded-lg border border-red-200">
                                <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                                <div className="flex-1">
                                  <p className="text-xs font-semibold text-red-900">
                                    Daily limit used
                                  </p>
                                  <p className="text-xs text-red-700 mt-0.5">
                                    Resets at midnight UTC
                                  </p>
                                </div>
                              </div>
                            ) : (
                              // Limit Available
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Zap className="w-4 h-4 text-green-600" />
                                  <span className="text-xs font-semibold text-gray-700">Daily Limit</span>
                                </div>
                                <span className="text-xs font-bold text-green-600">
                                  {currentTool.remainingToday} remaining
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Menu Items */}
                        <div className="py-1">
                          <button
                            onClick={handleSignOutClick}
                            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors"
                          >
                            <LogOut className="w-4 h-4" />
                            Sign Out
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Sign In Button */
                  <button
                    onClick={handleSignIn}
                    className="ml-4 px-6 py-2.5 rounded-xl font-semibold font-display text-sm text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    Sign In
                  </button>
                )}
              </>
            )}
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
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-[80vh] opacity-100 pb-6 overflow-y-auto' : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <div className="pt-4 space-y-2">
            {/* User Info in Mobile Menu - Only show if ENABLE_AUTH is true */}
            {ENABLE_AUTH && user && (
              <div className="mb-2 space-y-2">
                {/* User Profile Card */}
                <div className="px-2 py-2 rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-100">
                  <div className="flex items-center gap-3">
                    {user.photoURL ? (
                      <Image
                        src={user.photoURL}
                        alt={user.displayName || 'User'}
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-full border-2 border-purple-500"
                        unoptimized
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-semibold">
                        {user.displayName?.[0] || user.email?.[0] || 'U'}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {user.displayName || 'User'}
                      </p>
                      <p className="text-xs text-gray-600 truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Daily Usage - Mobile */}
                {ENABLE_DAILY_LIMITS && !usageLoading && currentTool && (
                  <div className="px-2 py-2 rounded-xl bg-white border border-gray-200">
                    {currentTool.remainingToday === 0 ? (
                      // Limit Reached
                      <div className="flex items-center gap-2 p-3 bg-red-50 rounded-lg border border-red-200">
                        <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-red-900">
                            Daily limit used
                          </p>
                          <p className="text-xs text-red-700 mt-0.5">
                            Resets at midnight UTC
                          </p>
                        </div>
                      </div>
                    ) : (
                      // Limit Available
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-green-600" />
                          <span className="text-xs font-semibold text-gray-700">Daily Limit</span>
                        </div>
                        <span className="text-xs font-bold text-green-600">
                          {currentTool.remainingToday} remaining
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <Link
              href="/"
              className="block px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
              style={{ color: COLORS.textSecondary }}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
              style={{ color: COLORS.textSecondary }}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/how-it-works"
              className="block px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
              style={{ color: COLORS.textSecondary }}
              onClick={() => setIsMenuOpen(false)}
            >
              How It Works
            </Link>
            <Link
              href="/contact"
              className="block px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
              style={{ color: COLORS.textSecondary }}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="/articles"
              className="block px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
              style={{ color: COLORS.textSecondary }}
              onClick={() => setIsMenuOpen(false)}
            >
              Articles
            </Link>

            {/* Tools Section - Mobile */}
            <div className="mt-2 pt-2 border-t border-gray-200">
              <p className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                All Tools
              </p>
              <a
                href="https://legal.yappdf.ai"
                className="flex items-center gap-3 px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
                style={{ color: COLORS.textSecondary }}
                onClick={() => setIsMenuOpen(false)}
              >
                Legal Clause Finder
              </a>
              <a
                href="https://medical.yappdf.ai"
                className="flex items-center gap-3 px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
                style={{ color: COLORS.textSecondary }}
                onClick={() => setIsMenuOpen(false)}
              >
                Medical Document Analyzer
              </a>
              <a
                href="https://finance.yappdf.ai"
                className="flex items-center gap-3 px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
                style={{ color: COLORS.textSecondary }}
                onClick={() => setIsMenuOpen(false)}
              >
                Finance Document Analyzer
              </a>
              <a
                href="https://resume.yappdf.ai"
                className="flex items-center gap-3 px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
                style={{ color: COLORS.textSecondary }}
                onClick={() => setIsMenuOpen(false)}
              >
                Resume Optimizer
              </a>
              <a
                href="https://property.yappdf.ai"
                className="flex items-center gap-3 px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
                style={{ color: COLORS.textSecondary }}
                onClick={() => setIsMenuOpen(false)}
              >
                Property Document Analyzer
              </a>
              <a
                href="https://insurance.yappdf.ai"
                className="flex items-center gap-3 px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
                style={{ color: COLORS.textSecondary }}
                onClick={() => setIsMenuOpen(false)}
              >
                Insurance Document Analyzer
              </a>
              <a
                href="https://education.yappdf.ai"
                className="flex items-center gap-3 px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
                style={{ color: COLORS.textSecondary }}
                onClick={() => setIsMenuOpen(false)}
              >
                Education Document Analyzer
              </a>
              <a
                href="https://business.yappdf.ai"
                className="flex items-center gap-3 px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
                style={{ color: COLORS.textSecondary }}
                onClick={() => setIsMenuOpen(false)}
              >
                Business Document Analyzer
              </a>
              <a
                href="https://invoice.yappdf.ai"
                className="flex items-center gap-3 px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
                style={{ color: COLORS.textSecondary }}
                onClick={() => setIsMenuOpen(false)}
              >
                Invoice Data Extractor
              </a>
              <a
                href="https://compliance.yappdf.ai"
                className="flex items-center gap-3 px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
                style={{ color: COLORS.textSecondary }}
                onClick={() => setIsMenuOpen(false)}
              >
                Compliance Document Analyzer
              </a>
            </div>

              {/* Legal Section - Mobile */
                <div className="mt-2 pt-2 border-t border-gray-200">
                  <p className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Legal
                  </p>
                  <Link
                    href="/privacy"
                    className="flex items-center gap-3 px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
                    style={{ color: COLORS.textSecondary }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/terms"
                    className="flex items-center gap-3 px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
                    style={{ color: COLORS.textSecondary }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Terms of Service
                  </Link>
                  <Link
                    href="/disclaimer"
                    className="flex items-center gap-3 px-2 py-2 rounded-xl font-medium font-display transition-all hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50"
                    style={{ color: COLORS.textSecondary }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Disclaimer
                  </Link>
                </div>
              }
            {ENABLE_AUTH && !loading && (
              <>
                {user ? (
                  <button
                    onClick={() => {
                      handleSignOutClick();
                      setIsMenuOpen(false);
                    }}
                    className="w-full mt-4 px-6 py-3 rounded-xl font-semibold font-display text-center text-gray-700 bg-gray-100 hover:bg-gray-200 shadow-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      handleSignIn();
                      setIsMenuOpen(false);
                    }}
                    className="w-full mt-4 px-6 py-3 rounded-xl font-semibold font-display text-center text-white bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg flex items-center justify-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    Sign In
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </nav>

      {/* Sign Out Confirmation Modal - Rendered outside nav for proper centering */}
      {showSignOutModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center animate-fade-in">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={cancelSignOut}
          />

          {/* Modal Content */}
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-8 animate-scale-in z-10">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-100 to-orange-100 flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-3">
              Sign Out?
            </h3>

            {/* Message */}
            <p className="text-gray-600 text-center mb-8">
              Are you sure you want to sign out? Your current session will end and the page will refresh.
            </p>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={cancelSignOut}
                className="flex-1 px-6 py-3 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmSignOut}
                className="flex-1 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 shadow-lg hover:shadow-xl transition-all"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
