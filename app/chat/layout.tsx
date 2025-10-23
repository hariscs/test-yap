import { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Chat with PDF | ' + SITE_CONFIG.name,
  description: 'Have a conversation with your PDF document using AI',
  robots: {
    index: false, // Don't index chat pages
    follow: true,
  },
};

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen w-screen overflow-hidden">
      {children}
    </div>
  );
}
