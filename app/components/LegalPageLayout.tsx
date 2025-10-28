'use client';

import { ReactNode } from 'react';
import { COLORS, GRADIENTS } from '@/lib/constants';

interface LegalPageLayoutProps {
  children: ReactNode;
}

export default function LegalPageLayout({ children }: LegalPageLayoutProps) {
  return (
    <main
      className="min-h-screen pt-16 relative overflow-hidden"
      style={{ backgroundColor: COLORS.background }}
    >
      {/* Animated Background Elements - Same as Homepage */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-20 left-10 w-72 h-72 bg-gradient-to-br ${GRADIENTS.orbPurple} rounded-full blur-3xl animate-float`}></div>
        <div className={`absolute top-40 right-10 w-96 h-96 bg-gradient-to-br ${GRADIENTS.orbBlue} rounded-full blur-3xl animate-float-delayed`}></div>
        <div className={`absolute bottom-20 left-1/2 w-80 h-80 bg-gradient-to-br ${GRADIENTS.orbIndigo} rounded-full blur-3xl animate-float-slow`}></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </main>
  );
}
