'use client'; // client component

import { useState, useEffect } from 'react';
import AdsenseLoader from './components/AdsenseLoader';
import DynamicHomePage from './components/DynamicHomePage';
import { getToolConfigClient } from '@/lib/toolConfigs';

export default function Home() {
  const [subdomain, setSubdomain] = useState('general');

  useEffect(() => {
    const host = window.location.hostname;
    const parts = host.split('.');
    if (parts.length > 2) {
      setSubdomain(parts[0]); // first part is subdomain
    } else {
      setSubdomain('general');
    }
  }, []);

  return (
    <>
      <AdsenseLoader subdomain={subdomain} />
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
