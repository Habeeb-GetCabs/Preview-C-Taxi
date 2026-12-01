import React from 'react';
import { FaqList } from '../components/FaqList';
import {
  CarIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  PlaneIcon,
  WhatsAppIcon,
} from '../components/Icons';
import { SiteLayout } from '../components/SiteLayout';
import {
  buildWhatsAppHref,
  LOCAL_FAQS,
  PHONE_DISPLAY,
  TEL_HREF,
  VERIFIED_FLEET,
  WHATSAPP_HREF,
} from '../data/siteConfig';
import { COIMBATORE_LOCALITIES } from '../data/taxiData';

const LOCAL_WHATSAPP_HREF = buildWhatsAppHref(
  'Hello C Taxi Services, I would like to book a local taxi in Coimbatore.'
);

const AIRPORT_WHATSAPP_HREF = buildWhatsAppHref(
  'Hello C Taxi Services, I would like to enquire about a Coimbatore Airport (CJB) taxi pickup or drop.'
);

export const LocalTaxiPage: React.FC = () => {
  return (
    <SiteLayout activeNav="local">
      {/* 1. Local Taxi Hero Section */}
      <section className="bg-[#0B0B0D] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFBF00]">
                Coimbatore City &amp; Airport Taxi
              </p>

              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
                Book a Local Taxi in Coimbatore
              </h1>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
                Looking for a convenient local taxi in Coimbatore? Contact C Taxi Services
                for local travel, business trips, shopping and airport transfers.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={TEL_HREF}
                  data-track-phone="local_hero"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-extrabold text-base transition-colors"
                >
                  <PhoneIcon className="w-5 h-5 shrink-0" />
                  <span>Call to Book Your Local Taxi</span>
                </a>

                <a
                  href={LOCAL_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-whatsapp="local_hero"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#05200E] font-bold text-base transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-[#FFBF00]" />
                  10–15 Min Pickup Dispatch
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-[#FFBF00]" />
                  Zero Surge Pricing
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-[#FFBF00]" />
                  Hourly &amp; Point-to-Point Rides
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#141418] aspect-video">
                <img
                  src="/images/fleet/local-hero-1280.webp"
                  srcSet="/images/fleet/local-hero-720.webp 720w, /images/fleet/local-hero-1280.webp 1280w"
                  sizes="(max-width: 1023px) 100vw, 560px"
                  width={1280}
                  height={720}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  alt="White local call taxi sedan parked in Coimbatore city for doorstep pickup"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Local Travel Benefits & Verified Rates */}
      <section className="py-14 sm:py-16 bg-[#0E0E11] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFBF00] mb-2">
              Local Travel Benefits
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Reliable City Rides Across Every Coimbatore Neighbourhood
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
              Whether you need a quick ride across town or a driver on standby for multiple
              appointments, our Coimbatore fleet is stationed across major city hubs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-3">
              <CarIcon className="w-5 h-5 text-[#FFBF00]" />
              <h3 className="font-heading text-lg font-bold text-white">
                Point-to-Point City Rides
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Standard metered local fare for Prime Sedan is{' '}
                <strong className="text-white">₹100 base + ₹30/km</strong> with zero peak
                surge charges.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-3">
              <ClockIcon className="w-5 h-5 text-[#FFBF00]" />
              <h3 className="font-heading text-lg font-bold text-white">
                Hourly Rental Packages
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Keep a cab and driver for multi-stop errands, hospital visits, or Cross Cut
                Road shopping from <strong className="text-white">₹350/hr (Sedan)</strong>{' '}
                and <strong className="text-white">₹500/hr (SUV)</strong>.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-3">
              <MapPinIcon className="w-5 h-5 text-[#FFBF00]" />
              <h3 className="font-heading text-lg font-bold text-white">
                Citywide Pickup Coverage
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Fast 10–15 minute doorstep pickup from Gandhipuram, RS Puram, Peelamedu,
                Saravanampatti, Singanallur, Hopes College, and Vadavalli.
              </p>
            </div>
          </div>

          {/* Verified Localities List */}
          <div className="rounded-xl bg-[#141418] border border-white/10 p-5 sm:p-6">
            <h4 className="font-heading font-semibold text-sm text-white mb-3">
              Coimbatore Local Pickup Areas Covered 24/7
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              {COIMBATORE_LOCALITIES.join(' · ')}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Available Local Fleet */}
      <section className="py-14 sm:py-16 bg-[#0B0B0D] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFBF00] mb-2">
              Available Vehicles
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Choose the Right AC Cab for Your City Ride
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_FLEET.map((car) => (
              <article
                key={car.id}
                className="rounded-xl bg-[#141418] border border-white/10 overflow-hidden flex flex-col"
              >
                <div className="aspect-[3/2] bg-[#1B1B21] overflow-hidden border-b border-white/10">
                  <img
                    src={car.image}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    alt={car.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-2.5 flex-1">
                  <h3 className="font-heading text-xl font-bold text-white">{car.name}</h3>
                  <p className="text-xs font-medium text-[#FFBF00]">{car.models}</p>
                  <p className="text-xs text-zinc-400">
                    {car.passengers} · {car.luggage}
                  </p>
                  <p className="text-sm text-zinc-300 leading-relaxed pt-1">{car.useCase}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Coimbatore Airport (CJB) Pickup & Drop Enquiry */}
      <section className="py-14 sm:py-16 bg-[#0E0E11] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-[#141418] border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 aspect-[10/7] lg:aspect-auto lg:h-full bg-[#1B1B21]">
              <img
                src="/images/destinations/airport-cjb-terminal.webp"
                width={1000}
                height={700}
                loading="lazy"
                decoding="async"
                alt="Coimbatore International Airport (CJB) terminal pickup and drop taxi service"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-9 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FFBF00]">
                <PlaneIcon className="w-4 h-4 shrink-0" />
                <span>Coimbatore International Airport (CJB)</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                24/7 CJB Airport Pickup &amp; Drop Service
              </h2>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Need an early-morning airport drop or terminal pickup at Peelamedu? Share your
                flight arrival or departure time and terminal pickup location—we assign a
                clean cab with boot space for your suitcases and monitor flight schedules with
                no waiting charge for flight delays.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={TEL_HREF}
                  data-track-phone="local_airport_block"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-bold text-sm sm:text-base transition-colors"
                >
                  <PhoneIcon className="w-4 h-4 shrink-0" />
                  <span>Call for Airport Taxi</span>
                </a>
                <a
                  href={AIRPORT_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-whatsapp="local_airport_block"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#05200E] font-bold text-sm sm:text-base transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Flight Details</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Simple 3-Step Booking Instructions */}
      <section className="py-14 sm:py-16 bg-[#0B0B0D]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFBF00] mb-2">
              How Booking Works
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Three Quick Steps to Book Your Ride
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-2">
              <span className="font-heading text-sm font-bold text-[#FFBF00] tabular-nums">
                STEP 01
              </span>
              <h3 className="font-heading text-lg font-bold text-white">
                Call or WhatsApp Us
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Reach our desk on {PHONE_DISPLAY} or send a WhatsApp message with your pickup
                locality, drop address, and time.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-2">
              <span className="font-heading text-sm font-bold text-[#FFBF00] tabular-nums">
                STEP 02
              </span>
              <h3 className="font-heading text-lg font-bold text-white">
                Confirm Vehicle &amp; Fare
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Choose a Prime Sedan, 6-seater SUV, or Innova Crysta and receive clear tariff
                details before dispatch.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-2">
              <span className="font-heading text-sm font-bold text-[#FFBF00] tabular-nums">
                STEP 03
              </span>
              <h3 className="font-heading text-lg font-bold text-white">
                Doorstep Pickup &amp; Pay Later
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Your driver arrives at your doorstep with cab details shared in advance. Pay via
                UPI or cash at the end of your trip.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Local Taxi FAQ */}
      <FaqList
        eyebrow="Local Taxi FAQ"
        heading="Local Cab & Airport Transfer Questions"
        items={LOCAL_FAQS}
      />

      {/* 7. Final Local Taxi CTA */}
      <section className="py-14 sm:py-16 bg-[#141418] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Need a Local Taxi in Coimbatore Right Now?
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto">
            Call our Coimbatore dispatch team or message us on WhatsApp for quick local cab
            confirmation.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <a
              href={TEL_HREF}
              data-track-phone="local_final_cta"
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-extrabold text-base tabular-nums transition-colors"
            >
              <PhoneIcon className="w-5 h-5 shrink-0" />
              <span>Call {PHONE_DISPLAY}</span>
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              data-track-whatsapp="local_final_cta"
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#05200E] font-bold text-base transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>Book on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};
