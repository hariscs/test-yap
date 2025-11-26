'use client';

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
      setSubdomain(parts[0]); // first part = subdomain
    } else {
      setSubdomain('general'); // main domain
    }
  }, []);

  return (
    <>
      {/* Load correct AdSense client per subdomain */}
      <AdsenseLoader subdomain={subdomain} />

      {/* Main page content */}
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
