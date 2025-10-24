import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Disclaimer - ${SITE_CONFIG.name}`,
  description: `${SITE_CONFIG.name} disclaimer - Our tool provides PDF redaction for informational purposes. Use at your own discretion.`,
  keywords: ['disclaimer', 'pdf redaction disclaimer', 'legal disclaimer'],
  authors: [{ name: `${SITE_CONFIG.name} Team` }],
  openGraph: {
    title: `Disclaimer - ${SITE_CONFIG.name}`,
    description: `${SITE_CONFIG.name} disclaimer - tool provided for informational purposes only.`,
    url: `${SITE_CONFIG.url}/disclaimer`,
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
    title: `Disclaimer - ${SITE_CONFIG.name}`,
    description: `${SITE_CONFIG.name} disclaimer and legal information.`,
    images: [SITE_CONFIG.logo],
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/disclaimer`,
  },
};

export default function DisclaimerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
