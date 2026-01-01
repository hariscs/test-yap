import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { SITE_CONFIG } from '@/lib/constants';
import { getCanonicalUrl } from '@/lib/toolConfigs';

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const hostname =
    headersList.get('x-forwarded-host') ||
    headersList.get('host') ||
    'www.yappdf.ai';

  let subdomainId = 'general';
  const parts = hostname.split('.');
  if (parts.length >= 3) {
    const firstPart = parts[0];
    if (firstPart && firstPart !== 'www') {
      subdomainId = firstPart;
    }
  }

  const canonicalUrl = getCanonicalUrl(subdomainId, '/disclaimer');

  return {
  title: `Disclaimer - ${SITE_CONFIG.name}`,
  description: `${SITE_CONFIG.name} disclaimer. YapPDF.ai provides AI-powered PDF chat and document analysis for informational purposes only.`,
  keywords: ['YapPDF disclaimer',
    'AI PDF disclaimer',
    'chat with PDF disclaimer',
    'document analysis disclaimer',
    'AI document assistant disclaimer',
    'legal disclaimer',],
  authors: [{ name: `${SITE_CONFIG.name} Team` }],
  openGraph: {
    title: `Disclaimer - ${SITE_CONFIG.name}`,
    description: `${SITE_CONFIG.name}  AI-powered PDF chat and document analysis are provided for informational use only.`,
    url: canonicalUrl,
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
    canonical: canonicalUrl,
  },
  };
}

export default function DisclaimerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
