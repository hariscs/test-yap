import DynamicHomePage from './components/DynamicHomePage';
import { getToolConfigClient } from '@/lib/toolConfigs';

export default function Home() {
  return <DynamicHomePage />;
}

// Generate metadata dynamically based on subdomain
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
