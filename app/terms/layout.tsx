import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Terms of Service - ${SITE_CONFIG.name}`,
  description: `Read ${SITE_CONFIG.name}'s terms of service for using our free PDF redaction tool.`,
  keywords: ['terms of service', 'pdf redaction terms', 'terms of use', 'legal terms'],
  authors: [{ name: `${SITE_CONFIG.name} Team` }],
  openGraph: {
    title: `Terms of Service - ${SITE_CONFIG.name}`,
    description: `${SITE_CONFIG.name} terms of service for using our free PDF redaction tool.`,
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
