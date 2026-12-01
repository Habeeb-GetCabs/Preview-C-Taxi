import React from 'react';
import {
  ArrowRightIcon,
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
  PageMeta,
  PHONE_DISPLAY,
  SITE_URL,
  TEL_HREF,
  VERIFIED_FLEET,
} from '../data/siteConfig';
import { TOUR_PACKAGES, TourPackage } from '../data/toursData';

const TOUR_IMAGES: Record<string, string> = {
  'ooty-coonoor-kotagiri': '/images/destinations/tour-ooty-lake.webp',
  'marudhamalai-isha-kovai-kutralam': '/images/destinations/tour-marudhamalai.webp',
  'palani-temple-pilgrimage': '/images/destinations/tour-palani-temple.webp',
  'valparai-topslip-safari': '/images/destinations/tour-valparai-hairpins.webp',
  'kodaikanal-hills': '/images/destinations/tour-kodaikanal-lake.webp',
};

export const AIRPORT_META: PageMeta = {
  path: '/airport-taxi/',
  canonical: `${SITE_URL}/airport-taxi/`,
  title: 'Coimbatore Airport Taxi (CJB) — 24/7 Pickup & Drop | C Taxi',
  description:
    'Book 24/7 Coimbatore International Airport (CJB) taxi pickup and drop with C Taxi Services. Clean AC Sedans & SUVs with zero flight delay fees. Call +91 90892 23344.',
  ogTitle: 'Coimbatore Airport Taxi (CJB) — 24/7 Pickup & Drop | C Taxi',
  ogDescription:
    'Punctual CJB Airport taxi transfers in Coimbatore. Call 90892 23344 or WhatsApp your flight details.',
  ogImage: '/images/destinations/airport-cjb-terminal.webp',
  preloadImage: '/images/destinations/airport-cjb-terminal.webp',
};

export const TOURS_HUB_META: PageMeta = {
  path: '/tours/',
  canonical: `${SITE_URL}/tours/`,
  title: 'Coimbatore Sightseeing Tours & Hill Station Cabs | C Taxi',
  description:
    'Book Coimbatore tour cabs to Ooty, Coonoor, Marudhamalai, Isha Yoga Center, Palani Temple, Valparai & Kodaikanal with C Taxi Services. Call +91 90892 23344.',
  ogTitle: 'Coimbatore Sightseeing Tours & Hill Station Cabs | C Taxi',
  ogDescription:
    'Dedicated AC cab packages from Coimbatore for Ooty, Palani, Isha Adiyogi, Valparai & Kodaikanal.',
  ogImage: '/images/destinations/tour-ooty-lake.webp',
};

export function getTourDetailMeta(tour: TourPackage): PageMeta {
  return {
    path: `/tours/${tour.slug}/`,
    canonical: `${SITE_URL}/tours/${tour.slug}/`,
    title: tour.pageTitle,
    description: tour.metaDescription,
    ogTitle: tour.pageTitle,
    ogDescription: tour.metaDescription,
    ogImage: TOUR_IMAGES[tour.slug] || '/images/seo/ctaxi-og-banner.webp',
    preloadImage: TOUR_IMAGES[tour.slug],
  };
}

export const AirportTaxiView: React.FC = () => {
  const waHref = buildWhatsAppHref(
    'Hello C Taxi Services, I would like to book a Coimbatore Airport (CJB) taxi.'
  );

  return (
    <SiteLayout activeNav="local">
      <section className="bg-[#0B0B0D] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FFBF00]">
                <PlaneIcon className="w-4 h-4" />
                <span>Coimbatore International Airport (CJB)</span>
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
                Coimbatore Airport Taxi Service (CJB)
              </h1>
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
                24/7 terminal pickups and city drops for Coimbatore Airport at Peelamedu.
                Dedicated AC sedans and SUVs with luggage space and flight-schedule tracking.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={TEL_HREF}
                  data-track-phone="airport_hero"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-extrabold text-base transition-colors"
                >
                  <PhoneIcon className="w-5 h-5 shrink-0" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-whatsapp="airport_hero"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#05200E] font-bold text-base transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>

              <p className="text-xs sm:text-sm text-zinc-400">
                Also looking for city point-to-point rides?{' '}
                <a href="/local-taxi/" className="text-[#FFBF00] hover:underline font-medium">
                  View Coimbatore Local Taxi Service
                </a>
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#141418] aspect-[10/7]">
                <img
                  src="/images/destinations/airport-cjb-terminal.webp"
                  width={1000}
                  height={700}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  alt="Coimbatore International Airport (CJB) terminal arrival and taxi pickup bay"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#0E0E11]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
            Available Airport Fleet
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_FLEET.map((car) => (
              <div
                key={car.id}
                className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-2"
              >
                <h3 className="font-heading text-lg font-bold text-white">{car.name}</h3>
                <p className="text-xs font-medium text-[#FFBF00]">{car.models}</p>
                <p className="text-xs text-zinc-400">
                  {car.passengers} · {car.luggage}
                </p>
                <p className="text-sm text-zinc-300 pt-1">{car.useCase}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export const ToursHubView: React.FC = () => {
  return (
    <SiteLayout activeNav="outstation">
      <section className="bg-[#0B0B0D] border-b border-white/10 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFBF00]">
            Coimbatore Tour Cabs
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Sightseeing &amp; Hill Station Cab Packages
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
            Dedicated AC cabs with experienced drivers from Coimbatore for Ooty, Coonoor,
            Marudhamalai &amp; Isha Yoga Center, Palani Temple, Valparai, and Kodaikanal.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={TEL_HREF}
              data-track-phone="tours_hub"
              className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-extrabold text-sm sm:text-base transition-colors"
            >
              <PhoneIcon className="w-4 h-4 shrink-0" />
              <span>Call {PHONE_DISPLAY}</span>
            </a>
            <a
              href="/outstation-cabs/"
              className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-xl bg-[#141418] hover:bg-[#1E1E24] border border-white/15 text-white font-semibold text-sm sm:text-base transition-colors"
            >
              <span>All Outstation Services</span>
              <ArrowRightIcon className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#0E0E11]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOUR_PACKAGES.map((tour) => (
            <article
              key={tour.slug}
              className="rounded-xl bg-[#141418] border border-white/10 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[10/7] bg-[#1B1B21] border-b border-white/10">
                  <img
                    src={TOUR_IMAGES[tour.slug] || '/images/destinations/tour-ooty-lake.webp'}
                    width={1000}
                    height={700}
                    loading="lazy"
                    decoding="async"
                    alt={tour.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FFBF00]">
                    {tour.duration}
                  </p>
                  <h2 className="font-heading text-xl font-bold text-white leading-snug">
                    {tour.title}
                  </h2>
                  <p className="text-sm text-zinc-400 leading-relaxed">{tour.tagline}</p>
                  <p className="text-sm font-bold text-white tabular-nums pt-1">
                    From ₹{tour.startingPrice.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
              <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                <a
                  href={`/tours/${tour.slug}/`}
                  className="inline-flex w-full items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-bold text-sm transition-colors"
                >
                  <span>View Tour Details</span>
                  <ArrowRightIcon className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
};

export const TourDetailView: React.FC<{ tour: TourPackage }> = ({ tour }) => {
  const waHref = buildWhatsAppHref(
    `Hello C Taxi Services, I would like to enquire about the ${tour.title} cab package from Coimbatore.`
  );
  const heroImg = TOUR_IMAGES[tour.slug] || '/images/destinations/tour-ooty-lake.webp';

  return (
    <SiteLayout activeNav="outstation">
      <section className="bg-[#0B0B0D] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <p className="text-xs text-zinc-400 mb-4">
            <a href="/outstation-cabs/" className="hover:text-[#FFBF00]">
              Outstation Taxi
            </a>{' '}
            /{' '}
            <a href="/tours/" className="hover:text-[#FFBF00]">
              Tours
            </a>{' '}
            / <span className="text-zinc-200">{tour.title}</span>
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFBF00]">
                {tour.badge}
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {tour.title}
              </h1>
              <p className="text-base text-zinc-300 leading-relaxed">{tour.tagline}</p>

              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-300 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <ClockIcon className="w-4 h-4 text-[#FFBF00]" />
                  {tour.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="w-4 h-4 text-[#FFBF00]" />
                  {tour.distance}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[#141418] border border-white/10 grid grid-cols-3 gap-3 text-center tabular-nums">
                <div>
                  <div className="text-xs text-zinc-400">Prime Sedan</div>
                  <div className="font-heading font-bold text-lg text-[#FFBF00]">
                    ₹{tour.sedanPrice.toLocaleString('en-IN')}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-400">Ertiga SUV</div>
                  <div className="font-heading font-bold text-lg text-white">
                    ₹{tour.suvPrice.toLocaleString('en-IN')}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-400">Innova Crysta</div>
                  <div className="font-heading font-bold text-lg text-white">
                    ₹{tour.crystaPrice.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={TEL_HREF}
                  data-track-phone={`tour_${tour.slug}`}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-extrabold text-base transition-colors"
                >
                  <PhoneIcon className="w-5 h-5 shrink-0" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-whatsapp={`tour_${tour.slug}`}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#05200E] font-bold text-base transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#141418] aspect-[10/7]">
                <img
                  src={heroImg}
                  width={1000}
                  height={700}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  alt={tour.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#0E0E11]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-heading text-2xl font-bold text-white">
              Route &amp; Key Sightseeing Stops
            </h2>
            <p className="text-sm text-zinc-400">{tour.routeOverview}</p>
            <div className="space-y-3">
              {tour.spots.map((spot, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#141418] border border-white/10 space-y-1"
                >
                  <h3 className="font-heading font-semibold text-base text-white">
                    {spot.name}
                  </h3>
                  <p className="text-sm text-zinc-400">{spot.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-3">
              <h3 className="font-heading text-lg font-bold text-white">
                Package Inclusions
              </h3>
              <ul className="space-y-2 text-sm text-zinc-300">
                {tour.inclusions.map((inc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckIcon className="w-4 h-4 text-[#FFBF00] shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-[#141418] border border-white/10 space-y-3">
              <h3 className="font-heading text-lg font-bold text-white">Exclusions</h3>
              <ul className="space-y-2 text-sm text-zinc-400 list-disc pl-5">
                {tour.exclusions.map((exc, i) => (
                  <li key={i}>{exc}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export const NotFoundView: React.FC = () => {
  return (
    <SiteLayout>
      <section className="py-20 bg-[#0B0B0D] min-h-[60vh] flex items-center justify-center">
        <div className="max-w-xl mx-auto px-4 text-center space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFBF00]">
            HTTP 404
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            The requested page could not be found. Visit our primary Coimbatore taxi pages or
            contact C Taxi Services directly on {PHONE_DISPLAY}.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="/"
              className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#FFBF00] hover:bg-[#E5AC00] text-[#0B0B0D] font-bold text-sm transition-colors"
            >
              Homepage
            </a>
            <a
              href="/local-taxi/"
              className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#141418] hover:bg-[#1E1E24] border border-white/15 text-white font-semibold text-sm transition-colors"
            >
              Local Taxi
            </a>
            <a
              href="/outstation-cabs/"
              className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#141418] hover:bg-[#1E1E24] border border-white/15 text-white font-semibold text-sm transition-colors"
            >
              Outstation Taxi
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};
