'use client';
import { useEffect } from 'react';

interface AdsenseLoaderProps {
  subdomain: string;
}

export default function AdsenseLoader({ subdomain }: AdsenseLoaderProps) {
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
    general: 'ca-pub-GENERAL-6380651680439965',
  };

  const client = adsenseMapping[subdomain || 'general'];

  useEffect(() => {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, [client]);

  return null;
}
