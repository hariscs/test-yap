import type { Metadata } from 'next';
import { Inter, Poppins, Space_Grotesk } from 'next/font/google';
import { headers } from 'next/headers';
import './globals.css';
import LayoutWrapper from './components/LayoutWrapper';
import { AuthProvider } from '@/lib/contexts/AuthContext';
import { SITE_CONFIG } from '@/lib/constants';
import { getToolConfigFromHostname, getCanonicalUrl } from '@/lib/toolConfigs';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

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

  const toolConfig = getToolConfigFromHostname(hostname);
  const canonicalUrl = getCanonicalUrl(subdomainId, '/');

  return {
    metadataBase: new URL(canonicalUrl),
    title: {
      default: SITE_CONFIG.name + ' - AI-Powered PDF Chat & Document Analysis',
      template: `%s | ${SITE_CONFIG.name}`,
    },
    description: SITE_CONFIG.description,
    keywords: [
      'PDF chat',
      'PDF AI',
      'AI PDF reader',
      'document analysis',
      'PDF summarizer',
      'legal document analyzer',
      'resume reviewer',
      'invoice extractor',
      'chat with PDF',
      'AI document assistant',
      'PDF conversation',
      'intelligent PDF reader',
    ],
    authors: [{ name: SITE_CONFIG.name }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    icons: {
      icon: [
        { url: '/icon.png', sizes: '512x512', type: 'image/png' },
      ],
      apple: [
        { url: '/apple-icon.png', sizes: '500x500', type: 'image/png' },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: SITE_CONFIG.name + ' - AI-Powered PDF Chat & Document Analysis',
      description: SITE_CONFIG.description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: SITE_CONFIG.name + ' - Chat with your PDFs using AI',
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: SITE_CONFIG.name + ' - AI-Powered PDF Chat',
      description: SITE_CONFIG.description,
      images: ['/og-image.png'],
      creator: '@yappdf',
    },
    verification: {
      // Add your verification codes when available
      // google: 'your-google-verification-code',
      // yandex: 'your-yandex-verification-code',
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    applicationCategory: 'BusinessApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    image: `${SITE_CONFIG.url}/yap-logo.png`,
    logo: `${SITE_CONFIG.url}/yap-logo.png`,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/yap-logo.png`,
      },
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased flex flex-col min-h-screen font-inter" suppressHydrationWarning>
        <AuthProvider>
          <LayoutWrapper>{children}</LayoutWrapper>
        </AuthProvider>
      </body>
    </html>
  );
}
