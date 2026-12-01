import React from 'react';
import {
  BRAND_SHORT,
  LOCATION_LABEL,
  PHONE_SHORT,
  PRIMARY_NAV,
  TEL_HREF,
  WHATSAPP_HREF,
} from '../data/siteConfig';
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from './Icons';

export interface SiteHeaderProps {
  activeNav?: 'home' | 'local' | 'outstation';
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({ activeNav }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0B0D]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[4.5rem] flex items-center justify-between gap-3">
        {/* Brand Identity */}
        <a
          href="/"
          className="flex items-center gap-3 shrink-0 group"
          aria-label="C Taxi Services Coimbatore Home"
        >
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#FFBF00] text-[#0B0B0D] font-heading font-extrabold text-xl sm:text-2xl flex items-center justify-center shrink-0">
            C
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-heading font-bold text-lg sm:text-xl tracking-tight text-white group-hover:text-[#FFBF00] transition-colors">
              {BRAND_SHORT}
            </span>
            <span className="text-[11px] font-medium tracking-wide text-zinc-400">
              {LOCATION_LABEL}
            </span>
          </span>
        </a>

        {/* Primary Desktop Navigation — 3 Core Pages Only */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
          {PRIMARY_NAV.map((item) => {
            const isActive = activeNav === item.key;
            return (
              <a
                key={item.key}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#FFBF00] bg-white/[0.06]'
                    : 'text-zinc-300 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Direct Call + Simple Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={TEL_HREF}
            data-track-phone="header"
            aria-label={`Call C Taxi Services at ${PHONE_SHORT}`}
            className="inline-flex items-center gap-2 min-h-[44px] px-3.5 sm:px-4 rounded-lg bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-bold text-xs sm:text-sm whitespace-nowrap tabular-nums transition-colors"
          >
            <PhoneIcon className="w-4 h-4 shrink-0" />
            <span>{PHONE_SHORT}</span>
          </a>

          <button
            type="button"
            data-menu-toggle
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 text-zinc-200 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            <span data-menu-icon-open>
              <MenuIcon className="w-5 h-5" />
            </span>
            <span data-menu-icon-close className="hidden">
              <CloseIcon className="w-5 h-5" />
            </span>
          </button>
        </div>
      </div>

      {/* Simple Mobile Dropdown Navigation */}
      <div
        id="mobile-nav-drawer"
        data-mobile-menu
        hidden
        className="md:hidden border-t border-white/10 bg-[#111114]"
      >
        <div className="max-w-6xl mx-auto px-4 py-4 space-y-2">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {PRIMARY_NAV.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between min-h-[44px] px-3.5 rounded-lg text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#FFBF00]/12 text-[#FFBF00]'
                      : 'text-zinc-200 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="pt-3 mt-2 border-t border-white/10 grid grid-cols-2 gap-2.5">
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              data-track-whatsapp="mobile_menu"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-3 rounded-lg bg-[#25D366] hover:bg-[#20BD5A] text-[#05200E] font-bold text-sm transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
            <a
              href={TEL_HREF}
              data-track-phone="mobile_menu"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-3 rounded-lg bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-bold text-sm tabular-nums transition-colors"
            >
              <PhoneIcon className="w-4 h-4 shrink-0" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
