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

  const canonicalUrl = getCanonicalUrl(subdomainId, '/contact');

  return {
  title: `Contact Us - ${SITE_CONFIG.name}`,
  description: `Contact ${SITE_CONFIG.name} for questions, suggestions, bug reports, or partnership opportunities.`,
  keywords: [ 'contact YapPDF',
    'YapPDF support',
    'AI PDF support',
    'chat with PDF support',
    'document analysis support',
    'contact YapPDF.ai',
    'PDF AI help',],
  authors: [{ name: `${SITE_CONFIG.name} Team` }],
  openGraph: {
    title: `Contact Us - ${SITE_CONFIG.name}`,
    description: `Get in touch with ${SITE_CONFIG.name} for support, feedback, or partnership opportunities.`,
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
    title: `Contact Us - ${SITE_CONFIG.name}`,
    description: `Get in touch with ${SITE_CONFIG.name} for questions, suggestions, or partnerships.`,
    images: [SITE_CONFIG.logo],
  },
  alternates: {
    canonical: canonicalUrl,
  },
  };
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
