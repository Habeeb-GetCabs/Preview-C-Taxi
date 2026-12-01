import React from 'react';
import { BRAND_NAME, PHONE_DISPLAY, TEL_HREF, VERIFIED_ADDRESS } from '../data/siteConfig';
import { CloseIcon } from './Icons';

export const PolicyDialog: React.FC = () => {
  return (
    <div
      data-policy-modal
      hidden
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl bg-[#141418] border border-white/15 text-zinc-200 overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10 bg-[#0E0E12]">
          <h4 id="policy-modal-title" className="font-heading font-bold text-lg text-white">
            {BRAND_NAME} — Legal &amp; Booking Policies
          </h4>
          <button
            type="button"
            data-close-policy
            aria-label="Close policies dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10 px-5 gap-2 bg-[#111115] overflow-x-auto">
          <button
            type="button"
            data-policy-tab="privacy"
            className="px-3 py-3 text-xs sm:text-sm font-semibold border-b-2 border-[#FFBF00] text-[#FFBF00] whitespace-nowrap cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            data-policy-tab="cancellation"
            className="px-3 py-3 text-xs sm:text-sm font-semibold border-b-2 border-transparent text-zinc-400 hover:text-white whitespace-nowrap cursor-pointer"
          >
            Cancellation Policy
          </button>
          <button
            type="button"
            data-policy-tab="terms"
            className="px-3 py-3 text-xs sm:text-sm font-semibold border-b-2 border-transparent text-zinc-400 hover:text-white whitespace-nowrap cursor-pointer"
          >
            Terms of Service
          </button>
        </div>

        {/* Content Panels */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-sm text-zinc-300 leading-relaxed">
          <div data-policy-panel="privacy" className="space-y-3">
            <p className="font-semibold text-white">Customer Data &amp; Privacy</p>
            <p>
              {BRAND_NAME} collects only the details you directly share over phone call or
              WhatsApp—such as your name, contact number, pickup location, drop point, and
              travel time—solely to dispatch your taxi and share driver information.
            </p>
            <p>
              We do not sell, rent, or trade passenger phone numbers or travel records to
              third-party marketers. Standard advertising analytics (Google Ads conversion
              measurement) may be used to understand website enquiry performance.
            </p>
            <p className="text-zinc-400 text-xs pt-2">
              Dispatch Office: {VERIFIED_ADDRESS} · Phone:{' '}
              <a href={TEL_HREF} className="text-[#FFBF00] hover:underline">
                {PHONE_DISPLAY}
              </a>
            </p>
          </div>

          <div data-policy-panel="cancellation" hidden className="space-y-3">
            <p className="font-semibold text-white">Booking Changes &amp; Cancellations</p>
            <p>
              If your travel schedule changes, please inform our dispatch desk at{' '}
              <a href={TEL_HREF} className="text-[#FFBF00] hover:underline">
                {PHONE_DISPLAY}
              </a>{' '}
              as early as possible so we can update or cancel your driver assignment smoothly.
            </p>
            <p>
              Any specific advance deposit or cancellation condition for multi-day outstation
              bookings is communicated directly at the time of booking confirmation.
            </p>
          </div>

          <div data-policy-panel="terms" hidden className="space-y-3">
            <p className="font-semibold text-white">Service &amp; Billing Terms</p>
            <p>
              All rides are subject to vehicle availability and route confirmation by our
              Coimbatore dispatch desk. For outstation trips, highway tolls, state border
              permits, and parking tickets are payable at actuals as per official receipts.
            </p>
            <p>
              Passengers are requested to check their belongings before leaving the vehicle.
              Payments are accepted via UPI, bank transfer, or cash upon trip completion.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
