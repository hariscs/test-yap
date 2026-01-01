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

  // Parse subdomain from hostname
  let subdomainId = 'general';
  const parts = hostname.split('.');
  if (parts.length >= 3) {
    const firstPart = parts[0];
    if (firstPart && firstPart !== 'www') {
      subdomainId = firstPart;
    }
  }

  const canonicalUrl = getCanonicalUrl(subdomainId, '/privacy');

  return {
    title: `Privacy Policy - ${SITE_CONFIG.name}`,
    description: `Read ${SITE_CONFIG.name}'s Privacy Policy to understand how we handle your data, documents, and personal information when using our AI-powered PDF chat and analysis tools.`,
    keywords: ['YapPDF privacy policy',
      'AI PDF privacy',
      'chat with PDF privacy',
      'document analysis privacy',
      'AI document security',
      'data protection',
      'PDF privacy',],
    authors: [{ name: `${SITE_CONFIG.name} Team` }],
    openGraph: {
      title: `Privacy Policy - ${SITE_CONFIG.name}`,
      description: `Understand how ${SITE_CONFIG.name} handles data, documents, and privacy when using AI-powered PDF chat.`,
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
      title: `Privacy Policy - ${SITE_CONFIG.name}`,
      description: `Understand how ${SITE_CONFIG.name} handles data, documents, and privacy when using AI-powered PDF chat.`,
      images: [SITE_CONFIG.logo],
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
