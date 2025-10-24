'use client';

import { usePathname } from 'next/navigation';
import NavBar from './NavBar';
import Footer from './Footer';
import AdBlockDetector from './AdBlockDetector';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Hide navbar and footer on /chat page
  const isChatPage = pathname === '/chat';

  if (isChatPage) {
    return <>{children}</>;
  }

  return (
    <>
      <NavBar />
      <main className="flex-1">{children}</main>
      <Footer />
      <AdBlockDetector
        title="Ad Blocker Detected"
        message="You can keep your ad blocker enabled for other sites, but please pause it just for YapPDF.ai. Click your ad blocker extension icon and select 'Pause on this site' or 'Disable on this site only.' This helps us keep our service free and accessible to everyone."
        blockScreen={true}
      />
    </>
  );
}
