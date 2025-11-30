'use client';

import { useState, useEffect } from 'react';
import AdsenseLoader from './AdsenseLoader';
import DynamicHomePage from './DynamicHomePage';

export default function HomeContent() {
  const [subdomain, setSubdomain] = useState('general');

  useEffect(() => {
    const host = window.location.hostname;
    const parts = host.split('.');
    if (parts.length > 2) setSubdomain(parts[0]);
    else setSubdomain('general');
  }, []);

  return (
    <>
      {/* <AdsenseLoader subdomain={subdomain} /> */}
      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6380651680439965"
        crossOrigin="anonymous"></script>
      <DynamicHomePage />
    </>
  );
}
