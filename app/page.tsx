import Head from 'next/head';
import DynamicHomePage from './components/DynamicHomePage';
import { getToolConfigClient } from '@/lib/toolConfigs';

// Props type for subdomain
interface PageProps {
  subdomain: string;
}

export default function Home({ subdomain }: PageProps) {
  // Mapping: subdomain => AdSense client ID
  const adsenseMapping: { [key: string]: string } = {
    finance: 'ca-pub-FINANCE-XXXX',
    business: 'ca-pub-BUSINESS-XXXX',
    legal: 'ca-pub-LEGAL-XXXX',
    medical: 'ca-pub-MEDICAL-XXXX',
    property: 'ca-pub-PROPERTY-XXXX',
    insurance: 'ca-pub-INSURANCE-XXXX',
    education: 'ca-pub-EDUCATION-XXXX',
    invoice: 'ca-pub-INVOICE-XXXX',
    resume: 'ca-pub-RESUME-XXXX',
    compliance: 'ca-pub-COMPLIANCE-XXXX',
    general: 'ca-pub-GENERAL-XXXX', // main domain
  };

  // Select current subdomain's AdSense client
  const currentClient = adsenseMapping[subdomain || 'general'];

  return (
    <>
      {/* Head section with dynamic AdSense */}
      <Head>
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${currentClient}`}
          crossOrigin="anonymous"
        />
      </Head>

      {/* Main content */}
      <DynamicHomePage />
    </>
  );
}

// Generate metadata dynamically based on subdomain/tool config
export async function generateMetadata() {
  const toolConfig = getToolConfigClient();

  return {
    title: toolConfig.metaTitle,
    description: toolConfig.metaDescription,
    keywords: toolConfig.metaKeywords,
    openGraph: {
      title: toolConfig.metaTitle,
      description: toolConfig.metaDescription,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: toolConfig.metaTitle,
      description: toolConfig.metaDescription,
    },
  };
}
