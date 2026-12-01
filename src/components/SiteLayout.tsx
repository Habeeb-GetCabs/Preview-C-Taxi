import React from 'react';
import { MobileBookingBar } from './MobileBookingBar';
import { PolicyDialog } from './PolicyDialog';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

export interface SiteLayoutProps {
  activeNav?: 'home' | 'local' | 'outstation';
  children: React.ReactNode;
}

export const SiteLayout: React.FC<SiteLayoutProps> = ({ activeNav, children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0D] text-zinc-100 mobile-bar-safe-pad">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#FFBF00] focus:text-[#0B0B0D] focus:font-bold"
      >
        Skip to content
      </a>

      <SiteHeader activeNav={activeNav} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <SiteFooter />
      <MobileBookingBar />
      <PolicyDialog />
    </div>
  );
};
