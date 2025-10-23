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
      <AdBlockDetector />
    </>
  );
}
