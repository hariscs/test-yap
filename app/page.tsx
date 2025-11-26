import HomeContent from './components/HomeContent';
import { getToolConfigClient } from '@/lib/toolConfigs';

export default function Page() {
  return <HomeContent />;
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
