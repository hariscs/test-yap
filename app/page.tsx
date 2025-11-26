import DynamicHomePage from './components/DynamicHomePage';
import AdsenseLoader from './components/AdsenseLoader';
import { getToolConfigClient } from '@/lib/toolConfigs';

interface PageProps {
  subdomain: string;
}

export default function Home({ subdomain }: PageProps) {
  return (
    <>
      {/* Client-side AdSense loader */}
      <AdsenseLoader subdomain={subdomain || 'general'} />

      {/* Main content */}
      <DynamicHomePage />
    </>
  );
}

// Metadata remains same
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
