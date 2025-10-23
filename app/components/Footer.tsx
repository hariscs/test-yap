import Link from 'next/link';
import { SITE_CONFIG, COLORS, LEGAL_PAGES } from '@/lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t mt-auto"
      style={{
        backgroundColor: COLORS.white,
        borderColor: COLORS.border,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span
                className="text-2xl font-bold"
                style={{ color: COLORS.primary }}
              >
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p
              className="text-sm mb-4 max-w-md"
              style={{ color: COLORS.textSecondary }}
            >
              {SITE_CONFIG.tagline}
            </p>
            <p
              className="text-sm max-w-md"
              style={{ color: COLORS.textSecondary }}
            >
              Upload any PDF and talk to it instantly. The AI understands your document
              and gives clear, human-like answers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/#tools"
                  className="text-sm transition-colors"
                  style={{ color: COLORS.textSecondary }}
                >
                  All Tools
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-sm transition-colors"
                  style={{ color: COLORS.textSecondary }}
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm transition-colors"
                  style={{ color: COLORS.textSecondary }}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm transition-colors"
                  style={{ color: COLORS.textSecondary }}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3
              className="font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              Legal
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href={LEGAL_PAGES.privacy}
                  className="text-sm transition-colors"
                  style={{ color: COLORS.textSecondary }}
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href={LEGAL_PAGES.terms}
                  className="text-sm transition-colors"
                  style={{ color: COLORS.textSecondary }}
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href={LEGAL_PAGES.cookies}
                  className="text-sm transition-colors"
                  style={{ color: COLORS.textSecondary }}
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-8 pt-8 border-t text-center"
          style={{ borderColor: COLORS.border }}
        >
          <p className="text-sm" style={{ color: COLORS.textSecondary }}>
            {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
