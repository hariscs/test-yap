'use client';

import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import NavBar from './NavBar';
import Footer from './Footer';
// import AdBlockDetector from './AdBlockDetector'; // Disabled for now

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [is404, setIs404] = useState(false);

  // Hide navbar and footer on /chat page
  const isChatPage = pathname === '/chat';

  useEffect(() => {
    // Check for 404 flag set by not-found page
    if (typeof document === 'undefined' || !document.body) return;

    const checkNotFound = () => {
      try {
        setIs404(document.body?.hasAttribute('data-not-found') || false);
      } catch (e) {
        setIs404(false);
      }
    };

    checkNotFound();

    // Use MutationObserver to detect changes
    try {
      if (typeof MutationObserver !== 'undefined') {
        const observer = new MutationObserver(checkNotFound);
        observer.observe(document.body, { attributes: true, attributeFilter: ['data-not-found'] });
        return () => observer.disconnect();
      }
    } catch (e) {
      // MutationObserver not supported or error
    }
  }, []);

  if (isChatPage) {
    return <>{children}</>;
  }

  // On 404 page: hide navbar, show footer
  if (is404) {
    return (
      <>
        {children}
        <Footer />
        {/* AdBlockDetector disabled for now */}
        {/* <AdBlockDetector
          title="Ad Blocker Detected"
          message="You can keep your ad blocker enabled for other sites, but please pause it just for YapPDF.ai. Click your ad blocker extension icon and select 'Pause on this site' or 'Disable on this site only.' This helps us keep our service free and accessible to everyone."
          blockScreen={true}
        /> */}
      </>
    );
  }

  return (
    <>
      <NavBar />
      <main className="flex-1">{children}</main>
      <Footer />
      {/* AdBlockDetector disabled for now */}
      {/* <AdBlockDetector
        title="Ad Blocker Detected"
        message="You can keep your ad blocker enabled for other sites, but please pause it just for YapPDF.ai. Click your ad blocker extension icon and select 'Pause on this site' or 'Disable on this site only.' This helps us keep our service free and accessible to everyone."
        blockScreen={true}
      /> */}
    </>
  );
}
