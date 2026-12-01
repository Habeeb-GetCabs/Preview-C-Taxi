import React from 'react';
import {
  BRAND_NAME,
  PHONE_DISPLAY,
  PHONE_SHORT,
  PRIMARY_NAV,
  TEL_HREF,
  VERIFIED_ADDRESS,
  WHATSAPP_HREF,
} from '../data/siteConfig';
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from './Icons';

export const SiteFooter: React.FC = () => {
  return (
    <footer className="bg-[#08080A] border-t border-white/10 text-zinc-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a href="/" className="inline-flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#FFBF00] text-[#0B0B0D] font-heading font-extrabold text-xl flex items-center justify-center shrink-0">
                C
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-heading font-bold text-lg text-white">
                  {BRAND_NAME}
                </span>
                <span className="text-xs text-zinc-400">Coimbatore, Tamil Nadu</span>
              </span>
            </a>

            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Dedicated call taxi service based in Coimbatore for local city rides,
              Coimbatore Airport (CJB) transfers, one-way drops, and round-trip outstation
              travel.
            </p>

            <div className="flex items-start gap-2.5 text-xs text-zinc-400 leading-relaxed">
              <MapPinIcon className="w-4 h-4 text-[#FFBF00] shrink-0 mt-0.5" />
              <span>{VERIFIED_ADDRESS}</span>
            </div>
          </div>

          {/* Primary Pages */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="font-heading font-semibold text-sm text-white uppercase tracking-wider">
              Taxi Services
            </h5>
            <ul className="space-y-2.5 text-sm">
              {PRIMARY_NAV.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="text-zinc-400 hover:text-[#FFBF00] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Booking Contact */}
          <div className="md:col-span-4 space-y-3">
            <h5 className="font-heading font-semibold text-sm text-white uppercase tracking-wider">
              Direct Booking Desk
            </h5>
            <p className="text-sm text-zinc-400">
              Available 24/7 for phone bookings and WhatsApp travel enquiries.
            </p>
            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 pt-1">
              <a
                href={TEL_HREF}
                data-track-phone="footer"
                aria-label={`Call C Taxi Services ${PHONE_SHORT}`}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-bold text-sm tabular-nums transition-colors"
              >
                <PhoneIcon className="w-4 h-4 shrink-0" />
                <span>Call {PHONE_DISPLAY}</span>
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                data-track-whatsapp="footer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg bg-[#18181D] hover:bg-[#222229] border border-white/15 text-white font-semibold text-sm transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Compliance Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <h6>
            &copy; {new Date().getFullYear()} {BRAND_NAME}, Coimbatore. All rights reserved.
          </h6>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              data-open-policy="privacy"
              className="hover:text-zinc-200 transition-colors cursor-pointer py-1"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              data-open-policy="cancellation"
              className="hover:text-zinc-200 transition-colors cursor-pointer py-1"
            >
              Cancellation Policy
            </button>
            <button
              type="button"
              data-open-policy="terms"
              className="hover:text-zinc-200 transition-colors cursor-pointer py-1"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
