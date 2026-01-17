'use client';

import { useEffect } from 'react';

export default function CanonicalTag() {
  useEffect(() => {
    // Get current hostname and path
    const hostname = window.location.hostname;
    const pathname = window.location.pathname;

    // Parse subdomain
    let canonicalUrl: string;
    const parts = hostname.split('.');

    if (parts.length >= 2 && !hostname.includes('localhost')) {
      const firstPart = parts[0];

      // If it's a subdomain (not www, not main domain)
      if (firstPart && firstPart !== 'www' && parts.length >= 3 && firstPart !== 'yappdf') {
        // Subdomain: https://subdomain.yappdf.ai/path
        canonicalUrl = `https://${firstPart}.yappdf.ai${pathname}`;
      } else {
        // Main domain or www: https://yappdf.ai/path (no www)
        canonicalUrl = `https://yappdf.ai${pathname}`;
      }
    } else {
      // Localhost or fallback
      canonicalUrl = `https://yappdf.ai${pathname}`;
    }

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
