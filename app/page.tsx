import AdsenseLoader from './components/AdsenseLoader';
import DynamicHomePage from './components/DynamicHomePage';
import { getToolConfigClient } from '@/lib/toolConfigs';

export default function Home({ subdomain }: { subdomain: string }) {
  return (
    <>
      <AdsenseLoader subdomain={subdomain || 'general'} />
      <DynamicHomePage />
    </>
  );
}

// Metadata stays the same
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
