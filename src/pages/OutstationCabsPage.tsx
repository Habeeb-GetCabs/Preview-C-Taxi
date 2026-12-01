import React from 'react';
import { FaqList } from '../components/FaqList';
import {
  CarIcon,
  CheckIcon,
  PhoneIcon,
  RouteIcon,
  ShieldIcon,
  WhatsAppIcon,
} from '../components/Icons';
import { SiteLayout } from '../components/SiteLayout';
import {
  buildWhatsAppHref,
  OUTSTATION_FAQS,
  PHONE_DISPLAY,
  TEL_HREF,
  VERIFIED_FLEET,
} from '../data/siteConfig';

const OUTSTATION_WHATSAPP_HREF = buildWhatsAppHref(
  'Hello C Taxi Services, I would like to enquire about an outstation taxi from Coimbatore.'
);

export const OutstationCabsPage: React.FC = () => {
  return (
    <SiteLayout activeNav="outstation">
      {/* 1. Outstation Hero Section */}
      <section className="bg-[#0B0B0D] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFBF00]">
                One-Way · Round-Trip · Multi-Day Travel
              </p>

              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
                Outstation Taxi Service from Coimbatore
              </h1>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
                Plan your next journey with C Taxi Services. Enquire about one-way drops,
                round trips and comfortable long-distance taxi travel from Coimbatore.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={TEL_HREF}
                  data-track-phone="outstation_hero"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-extrabold text-base transition-colors"
                >
                  <PhoneIcon className="w-5 h-5 shrink-0" />
                  <span>Enquire About Outstation Taxi</span>
                </a>

                <a
                  href={OUTSTATION_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-whatsapp="outstation_hero"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#05200E] font-bold text-base transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-[#FFBF00]" />
                  One-Way &amp; Round-Trip Options
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-[#FFBF00]" />
                  Experienced Highway &amp; Hill Drivers
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-[#FFBF00]" />
                  Upfront Fare Clarity
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#141418] aspect-video">
                <img
                  src="/images/fleet/outstation-hero-1280.webp"
                  srcSet="/images/fleet/outstation-hero-720.webp 720w, /images/fleet/outstation-hero-1280.webp 1280w"
                  sizes="(max-width: 1023px) 100vw, 560px"
                  width={1280}
                  height={720}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  alt="White executive SUV cab travelling from Coimbatore toward Western Ghats highway"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Core Outstation Services */}
      <section className="py-14 sm:py-16 bg-[#0E0E11] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFBF00] mb-2">
              Outstation Services
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Flexible Outstation Travel Tailored to Your Schedule
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-3">
              <RouteIcon className="w-5 h-5 text-[#FFBF00]" />
              <h3 className="font-heading text-xl font-bold text-white">
                One-Way Taxi Service
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Dedicated point-to-point drops from Coimbatore to cities across Tamil Nadu,
                Kerala, and Karnataka without booking a return journey.
              </p>
              <p className="text-xs text-zinc-400 pt-1">
                Standard Sedan from ₹15/km (min 130 km, ₹500 driver allowance) · Family SUV
                from ₹22/km (min 130 km, ₹600 driver allowance).
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-3">
              <CarIcon className="w-5 h-5 text-[#FFBF00]" />
              <h3 className="font-heading text-xl font-bold text-white">
                Round-Trip Taxi Service
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Ideal for family weddings, temple visits, business trips, and weekend returns
                where your cab stays with you throughout the journey.
              </p>
              <p className="text-xs text-zinc-400 pt-1">
                Prime Sedan round-trip day rental from ₹2,000/day + ₹12/km (min 100 km/day).
                SUV &amp; Innova Crysta quoted on request.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-3">
              <ShieldIcon className="w-5 h-5 text-[#FFBF00]" />
              <h3 className="font-heading text-xl font-bold text-white">
                Long-Distance &amp; Hill Travel
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Multi-day intercity travel and ghat-road journeys to Ooty (starting from
                ₹3,000), Coonoor, Valparai, Kodaikanal, Madurai, Chennai, and Bengaluru.
              </p>
              <p className="text-xs text-zinc-400 pt-1">
                Mountain-experienced commercial drivers with well-serviced AC vehicles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Verified Driver & Fleet Information */}
      <section className="py-14 sm:py-16 bg-[#0B0B0D] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFBF00] mb-2">
              Vehicles &amp; Chauffeurs
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Comfortable Commercial Fleet for Long Journeys
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-2 leading-relaxed">
              Every outstation cab is operated by a licensed commercial chauffeur familiar with
              South Indian highways and Nilgiri hill routes.
            </p>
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

      {/* 4. Simple Booking Instructions & Direct Fare Enquiry CTA */}
      <section className="py-14 sm:py-16 bg-[#0E0E11]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFBF00] mb-2">
              Simple Booking Process
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Get a Clear Outstation Fare Quote Before You Travel
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-2">
              <span className="font-heading text-sm font-bold text-[#FFBF00] tabular-nums">
                STEP 01
              </span>
              <h3 className="font-heading text-lg font-bold text-white">
                Share Your Route &amp; Dates
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Call or WhatsApp your destination, trip type (one-way or round trip), travel
                date, and number of passengers.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-2">
              <span className="font-heading text-sm font-bold text-[#FFBF00] tabular-nums">
                STEP 02
              </span>
              <h3 className="font-heading text-lg font-bold text-white">
                Receive Transparent Estimate
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Our desk provides your vehicle option, per-km or day rental breakdown, and
                applicable toll/permit notes clearly upfront.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-2">
              <span className="font-heading text-sm font-bold text-[#FFBF00] tabular-nums">
                STEP 03
              </span>
              <h3 className="font-heading text-lg font-bold text-white">
                On-Time Doorstep Departure
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Vehicle and chauffeur details are shared ahead of departure for a smooth start
                from anywhere in Coimbatore.
              </p>
            </div>
          </div>

          {/* Dedicated Fare Enquiry Box */}
          <div className="rounded-2xl bg-[#141418] border border-[#FFBF00]/30 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                Planning an Outstation Trip from Coimbatore?
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Speak directly with our team for an instant fare estimate for Sedan, Ertiga
                SUV, or Toyota Innova Crysta.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
              <a
                href={TEL_HREF}
                data-track-phone="outstation_fare_enquiry"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-extrabold text-sm sm:text-base tabular-nums transition-colors"
              >
                <PhoneIcon className="w-4 h-4 shrink-0" />
                <span>Call {PHONE_DISPLAY}</span>
              </a>
              <a
                href={OUTSTATION_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                data-track-whatsapp="outstation_fare_enquiry"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#05200E] font-bold text-sm sm:text-base transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp Fare Quote</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Outstation FAQ */}
      <FaqList
        eyebrow="Outstation FAQ"
        heading="Questions About Outstation Cabs"
        items={OUTSTATION_FAQS}
      />

      {/* 6. Final Outstation CTA */}
      <section className="py-14 sm:py-16 bg-[#141418] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Ready to Enquire About Your Outstation Cab?
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto">
            Call or message C Taxi Services on WhatsApp for quick availability and route
            assistance.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <a
              href={TEL_HREF}
              data-track-phone="outstation_final_cta"
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-extrabold text-base tabular-nums transition-colors"
            >
              <PhoneIcon className="w-5 h-5 shrink-0" />
              <span>Enquire — {PHONE_DISPLAY}</span>
            </a>
            <a
              href={OUTSTATION_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              data-track-whatsapp="outstation_final_cta"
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
