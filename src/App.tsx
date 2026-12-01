import React, { useEffect, useState } from 'react';
import { initSiteInteractions } from './client/site';
import {
  HOME_META,
  LOCAL_META,
  OUTSTATION_META,
  PageMeta,
} from './data/siteConfig';
import { TOUR_PACKAGES, TourPackage } from './data/toursData';
import { HomePage } from './pages/HomePage';
import { LocalTaxiPage } from './pages/LocalTaxiPage';
import { OutstationCabsPage } from './pages/OutstationCabsPage';
import {
  AIRPORT_META,
  AirportTaxiView,
  getTourDetailMeta,
  NotFoundView,
  TOURS_HUB_META,
  TourDetailView,
  ToursHubView,
} from './pages/PreservedSeoPages';

type RouteMatch =
  | { kind: 'home'; meta: PageMeta }
  | { kind: 'local'; meta: PageMeta }
  | { kind: 'outstation'; meta: PageMeta }
  | { kind: 'airport'; meta: PageMeta }
  | { kind: 'tours'; meta: PageMeta }
  | { kind: 'tour-detail'; tour: TourPackage; meta: PageMeta }
  | { kind: 'not-found'; meta: PageMeta };

const NOT_FOUND_META: PageMeta = {
  path: '/404.html',
  canonical: 'https://ctaxicab.com/',
  title: 'Page Not Found (404) | C Taxi Services Coimbatore',
  description:
    'The requested page could not be found. Call C Taxi Services Coimbatore at +91 90892 23344.',
  ogTitle: 'Page Not Found | C Taxi Services Coimbatore',
  ogDescription: 'Call C Taxi Services Coimbatore at +91 90892 23344.',
  ogImage: '/images/seo/ctaxi-og-banner.webp',
};

function resolveRoute(pathnameInput: string): RouteMatch {
  const clean = (pathnameInput.toLowerCase().trim().replace(/\/+$/, '') || '/').replace(
    /\.html$/,
    ''
  );

  if (clean === '/' || clean === '/index' || clean === '/home') {
    return { kind: 'home', meta: HOME_META };
  }

  if (
    clean === '/local-taxi' ||
    clean === '/local' ||
    clean === '/call-taxi' ||
    clean === '/city-taxi' ||
    clean === '/red-taxi'
  ) {
    return { kind: 'local', meta: LOCAL_META };
  }

  if (
    clean === '/outstation-cabs' ||
    clean === '/outstation' ||
    clean === '/one-way-taxi' ||
    clean === '/oneway-taxi'
  ) {
    return { kind: 'outstation', meta: OUTSTATION_META };
  }

  if (clean === '/airport-taxi' || clean === '/airport') {
    return { kind: 'airport', meta: AIRPORT_META };
  }

  if (clean === '/tours' || clean === '/tour') {
    return { kind: 'tours', meta: TOURS_HUB_META };
  }

  if (clean.startsWith('/tours/') || clean.startsWith('/tour/')) {
    const slug = clean.replace(/^\/tours?\//, '');
    const found = TOUR_PACKAGES.find((t) => t.slug === slug);
    if (found) {
      return { kind: 'tour-detail', tour: found, meta: getTourDetailMeta(found) };
    }
  }

  return { kind: 'not-found', meta: NOT_FOUND_META };
}

export default function App() {
  const [route, setRoute] = useState<RouteMatch>(() =>
    resolveRoute(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  useEffect(() => {
    (window as unknown as { __CTAXI_DEV_REACT__?: boolean }).__CTAXI_DEV_REACT__ = true;

    const handlePopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    document.title = route.meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', route.meta.description);

    const cleanup = initSiteInteractions();
    return cleanup;
  }, [route]);

  switch (route.kind) {
    case 'home':
      return <HomePage />;
    case 'local':
      return <LocalTaxiPage />;
    case 'outstation':
      return <OutstationCabsPage />;
    case 'airport':
      return <AirportTaxiView />;
    case 'tours':
      return <ToursHubView />;
    case 'tour-detail':
      return <TourDetailView tour={route.tour} />;
    default:
      return <NotFoundView />;
  }
}
