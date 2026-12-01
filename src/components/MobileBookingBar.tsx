import React from 'react';
import { PHONE_SHORT, TEL_HREF, WHATSAPP_HREF } from '../data/siteConfig';
import { PhoneIcon, WhatsAppIcon } from './Icons';

export const MobileBookingBar: React.FC = () => {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B0B0D]/95 backdrop-blur-md border-t border-white/15 px-3 pt-2.5 safe-bottom-bar"
      role="region"
      aria-label="Quick booking actions"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          data-track-whatsapp="mobile_sticky_bar"
          aria-label="Book on WhatsApp"
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 rounded-lg bg-[#25D366] active:bg-[#20BD5A] text-[#05200E] font-bold text-sm transition-colors"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
          <span>WhatsApp</span>
        </a>
        <a
          href={TEL_HREF}
          data-track-phone="mobile_sticky_bar"
          aria-label={`Call Now ${PHONE_SHORT}`}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 rounded-lg bg-[#FFBF00] active:bg-[#E5AC00] text-[#0B0B0D] font-extrabold text-sm tabular-nums transition-colors"
        >
          <PhoneIcon className="w-4 h-4 shrink-0" />
          <span>Call Now</span>
        </a>
      </div>
    </div>
  );
};
