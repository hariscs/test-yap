import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Privacy Policy - ${SITE_CONFIG.name}`,
  description: `${SITE_CONFIG.name}'s privacy policy. Your files are processed locally in your browser - we never upload or store your PDFs.`,
  keywords: ['privacy policy', 'pdf redaction privacy', 'data protection', 'secure pdf redaction'],
  authors: [{ name: `${SITE_CONFIG.name} Team` }],
  openGraph: {
    title: `Privacy Policy - ${SITE_CONFIG.name}`,
    description: `${SITE_CONFIG.name}'s privacy policy - client-side PDF processing, no data collection.`,
    url: `${SITE_CONFIG.url}/privacy`,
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
    title: `Privacy Policy - ${SITE_CONFIG.name}`,
    description: `${SITE_CONFIG.name} privacy policy - no data collection, client-side processing.`,
    images: [SITE_CONFIG.logo],
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/privacy`,
  },
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
