'use client';

import { useEffect } from 'react';

export default function CanonicalTag() {
  useEffect(() => {
    // Get current hostname and path
    const hostname = window.location.hostname;
    const pathname = window.location.pathname;

    // Parse subdomain
    let subdomain = 'www';
    const parts = hostname.split('.');

    if (parts.length >= 2 && !hostname.includes('localhost')) {
      const firstPart = parts[0];
      if (firstPart && firstPart !== 'www' && parts.length >= 3) {
        subdomain = firstPart;
      }
    }

    // Build canonical URL
    const canonicalUrl = `https://${subdomain}.yappdf.ai${pathname}`;

    // Update or create canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');

    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', canonicalUrl);
      document.head.appendChild(canonicalLink);
    }
  }, []);

  return null;
}
