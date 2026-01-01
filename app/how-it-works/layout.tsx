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

  const canonicalUrl = getCanonicalUrl(subdomainId, '/how-it-works');

  return {
  title: `How it Works - ${SITE_CONFIG.name}`,
  description: `Learn how ${SITE_CONFIG.name} lets you chat with PDFs, analyze documents, summarize content, and extract insights using AI in seconds.`,
  keywords: [ 'how YapPDF works',
    'chat with PDF',
    'AI PDF reader',
    'PDF document analysis',
    'PDF summarizer',
    'AI document assistant',
    'analyze PDF with AI',
    'PDF insights',
    'intelligent PDF reader',],
  authors: [{ name: `${SITE_CONFIG.name} Team` }],
  openGraph: {
    title: `How It Works – AI-Powered PDF Chat |  ${SITE_CONFIG.name}`,
    description: `Learn how to securely redact PDFs with ${SITE_CONFIG.name}.`,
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
    title: `How It Works – AI-Powered PDF Chat | ${SITE_CONFIG.name}`,
    description: `Learn how to securely redact PDFs with ${SITE_CONFIG.name}.`,
    images: [SITE_CONFIG.logo],
  },
  alternates: {
    canonical: canonicalUrl,
  },
  };
}

export default function HowItWorksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
