import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Terms of Service - ${SITE_CONFIG.name}`,
   description: `Review the Terms of Service for ${SITE_CONFIG.name} to understand the rules, limitations, and conditions for using our AI-powered PDF chat and document analysis platform.`,
   keywords: [
    'YapPDF terms of service',
    'AI PDF terms',
    'chat with PDF terms',
    'document analysis terms',
    'terms of use',
    'legal terms',
  ],
  authors: [{ name: `${SITE_CONFIG.name} Team` }],
  openGraph: {
    title: `Terms of Service - ${SITE_CONFIG.name}`,
     description: `Terms and conditions for using ${SITE_CONFIG.name}, an AI-powered PDF chat and document analysis platform.`,
    url: `${SITE_CONFIG.url}/terms`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.logo,
        width: 500,
        height: 500,
        alt: SITE_CONFIG.name,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: `Terms of Service - ${SITE_CONFIG.name}`,
    description: `${SITE_CONFIG.name} terms of service for using our free tool.`,
    images: [SITE_CONFIG.logo],
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/terms`,
  },
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
