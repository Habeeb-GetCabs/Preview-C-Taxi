import React from 'react';
import { FaqList } from '../components/FaqList';
import {
  ArrowRightIcon,
  CarIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  RouteIcon,
  ShieldIcon,
  WhatsAppIcon,
} from '../components/Icons';
import { SiteLayout } from '../components/SiteLayout';
import {
  HOME_FAQS,
  PHONE_DISPLAY,
  PHONE_SHORT,
  TEL_HREF,
  VERIFIED_ADDRESS,
  WHATSAPP_HREF,
} from '../data/siteConfig';
import { TESTIMONIALS } from '../data/taxiData';

export const HomePage: React.FC = () => {
  return (
    <SiteLayout activeNav="home">
      {/* 1. Primary Hero Section */}
      <section className="relative bg-[#0B0B0D] overflow-hidden border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFBF00]">
                COIMBATORE&apos;S CALL TAXI SERVICE
              </p>

              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
                Your Trusted Taxi Service in Coimbatore
              </h1>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
                Book comfortable local rides, airport transfers and outstation cabs with C
                Taxi Services. Call us for easy booking and travel enquiries.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={TEL_HREF}
                  data-track-phone="home_hero"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-extrabold text-base tabular-nums transition-colors"
                >
                  <PhoneIcon className="w-5 h-5 shrink-0" />
                  <span>Call Now — {PHONE_SHORT}</span>
                </a>

                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-whatsapp="home_hero"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#05200E] font-bold text-base transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-[#FFBF00]" />
                  24/7 Dispatch Desk
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-[#FFBF00]" />
                  Clean AC Sedans &amp; SUVs
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-[#FFBF00]" />
                  CJB Airport &amp; Citywide Pickup
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#141418] aspect-video">
                <img
                  src="/images/fleet/home-hero-1280.webp"
                  srcSet="/images/fleet/home-hero-720.webp 720w, /images/fleet/home-hero-1280.webp 1280w"
                  sizes="(max-width: 1023px) 100vw, 560px"
                  width={1280}
                  height={720}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  alt="C Taxi Services Coimbatore fleet including Maruti Dzire sedan, Maruti Ertiga SUV, and Toyota Innova Crysta"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Two Core Service Selection Cards */}
      <section className="py-14 sm:py-16 bg-[#0E0E11] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-8 sm:mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFBF00] mb-2">
              Select Your Journey
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Choose Local or Outstation Taxi Service
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: LOCAL TAXI */}
            <article className="flex flex-col justify-between rounded-2xl bg-[#141418] border border-white/10 hover:border-[#FFBF00]/45 transition-colors overflow-hidden">
              <div>
                <div className="aspect-video bg-[#1B1B21] overflow-hidden border-b border-white/10">
                  <img
                    src="/images/fleet/local-hero-720.webp"
                    srcSet="/images/fleet/local-hero-720.webp 720w, /images/fleet/local-hero-1280.webp 1280w"
                    sizes="(max-width: 767px) 100vw, 540px"
                    width={720}
                    height={405}
                    loading="lazy"
                    decoding="async"
                    alt="C Taxi Coimbatore local sedan cab for city rides and airport transfers"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FFBF00]">
                    <CarIcon className="w-4 h-4 shrink-0" />
                    <span>City &amp; CJB Airport</span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white tracking-tight">
                    LOCAL TAXI
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    Convenient taxi bookings for local travel in Coimbatore.
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    Point-to-point city rides, hourly rentals, business visits, and
                    Coimbatore Airport (CJB) transfers.
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                <a
                  href="/local-taxi/"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-bold text-sm sm:text-base transition-colors"
                >
                  <span>Book Local Taxi</span>
                  <ArrowRightIcon className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </article>

            {/* Card 2: OUTSTATION TAXI */}
            <article className="flex flex-col justify-between rounded-2xl bg-[#141418] border border-white/10 hover:border-[#FFBF00]/45 transition-colors overflow-hidden">
              <div>
                <div className="aspect-video bg-[#1B1B21] overflow-hidden border-b border-white/10">
                  <img
                    src="/images/fleet/outstation-hero-720.webp"
                    srcSet="/images/fleet/outstation-hero-720.webp 720w, /images/fleet/outstation-hero-1280.webp 1280w"
                    sizes="(max-width: 767px) 100vw, 540px"
                    width={720}
                    height={405}
                    loading="lazy"
                    decoding="async"
                    alt="C Taxi outstation SUV cab travelling from Coimbatore toward hill stations and highways"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FFBF00]">
                    <RouteIcon className="w-4 h-4 shrink-0" />
                    <span>One-Way &amp; Round Trip</span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white tracking-tight">
                    OUTSTATION TAXI
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    One-way and round-trip taxi services from Coimbatore.
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    Comfortable highway sedans, 6-seater SUVs, and Innova Crysta for
                    intercity, family, and hill-station travel.
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                <a
                  href="/outstation-cabs/"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-bold text-sm sm:text-base transition-colors"
                >
                  <span>Book Outstation Taxi</span>
                  <ArrowRightIcon className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Compact Why Choose C Taxi Section */}
      <section className="py-14 sm:py-16 bg-[#0B0B0D] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-8 sm:mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFBF00] mb-2">
              Why Choose C Taxi Services
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Simple Booking. Clean Vehicles. Dependable Drivers.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-5 rounded-xl bg-[#141418] border border-white/10 space-y-2.5">
              <PhoneIcon className="w-5 h-5 text-[#FFBF00]" />
              <h3 className="font-heading font-semibold text-base text-white">
                Direct Call &amp; WhatsApp
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Speak directly with our Coimbatore booking desk with no complicated forms or
                app sign-ups.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#141418] border border-white/10 space-y-2.5">
              <ClockIcon className="w-5 h-5 text-[#FFBF00]" />
              <h3 className="font-heading font-semibold text-base text-white">
                24/7 Coimbatore Dispatch
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Available day and night for early-morning CJB airport drops and scheduled
                highway departures.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#141418] border border-white/10 space-y-2.5">
              <CarIcon className="w-5 h-5 text-[#FFBF00]" />
              <h3 className="font-heading font-semibold text-base text-white">
                Sedan, SUV &amp; Crysta
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Well-maintained air-conditioned commercial vehicles matched to your passenger
                and luggage space.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#141418] border border-white/10 space-y-2.5">
              <ShieldIcon className="w-5 h-5 text-[#FFBF00]" />
              <h3 className="font-heading font-semibold text-base text-white">
                Clear Upfront Pricing
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Transparent tariff breakdown shared before your ride starts—pay via UPI or
                cash on completion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Small Genuine Trust Section */}
      <section className="py-14 sm:py-16 bg-[#0E0E11]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFBF00] mb-2">
                Coimbatore Base &amp; Rider Feedback
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Trusted by Families &amp; Business Travellers
              </h2>
            </div>
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-400">
              <MapPinIcon className="w-4 h-4 text-[#FFBF00] shrink-0" />
              <span>{VERIFIED_ADDRESS}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((review, index) => (
              <blockquote
                key={index}
                className="flex flex-col justify-between p-6 rounded-xl bg-[#141418] border border-white/10 space-y-4"
              >
                <p className="text-sm text-zinc-300 leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
                <footer className="pt-3 border-t border-white/10">
                  <div className="font-heading font-semibold text-sm text-white">
                    {review.name}
                  </div>
                  <div className="text-xs text-zinc-400">
                    {review.role} · {review.locality}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Short FAQ Section */}
      <FaqList heading="Frequently Asked Questions" items={HOME_FAQS} />

      {/* 6. Final Phone & WhatsApp Booking Section */}
      <section className="py-14 sm:py-16 bg-[#141418] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFBF00]">
            Ready to Travel?
          </p>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Book Your Coimbatore Taxi in One Call
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto leading-relaxed">
            Share your pickup point, destination, and timing with our dispatch desk for quick
            confirmation.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <a
              href={TEL_HREF}
              data-track-phone="home_final_cta"
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-extrabold text-base tabular-nums transition-colors"
            >
              <PhoneIcon className="w-5 h-5 shrink-0" />
              <span>Call {PHONE_DISPLAY}</span>
            </a>

            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              data-track-whatsapp="home_final_cta"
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
