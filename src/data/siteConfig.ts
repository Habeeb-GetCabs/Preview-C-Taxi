export const SITE_URL = 'https://ctaxicab.com';
export const BRAND_NAME = 'C Taxi Services';
export const BRAND_SHORT = 'C Taxi';
export const LOCATION_LABEL = 'Coimbatore, Tamil Nadu';
export const VERIFIED_ADDRESS =
  'Avinashi Road, Peelamedu & Gandhipuram, Coimbatore, Tamil Nadu 641004';

export const PHONE_E164 = '+919089223344';
export const PHONE_DISPLAY = '+91 90892 23344';
export const PHONE_SHORT = '90892 23344';
export const TEL_HREF = 'tel:+919089223344';

export const WHATSAPP_DEFAULT_MESSAGE =
  'Hello C Taxi Services, I would like to enquire about a taxi booking from Coimbatore.';

export function buildWhatsAppHref(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/919089223344?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_HREF = buildWhatsAppHref();

export const GOOGLE_ADS_ID = 'AW-333870129';
export const GOOGLE_ADS_PHONE_CONVERSION = 'AW-333870129/NGyOCOaojbEdELHomZ8B';

export interface NavItem {
  label: string;
  href: string;
  key: 'home' | 'local' | 'outstation';
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', href: '/', key: 'home' },
  { label: 'Local Taxi', href: '/local-taxi/', key: 'local' },
  { label: 'Outstation Taxi', href: '/outstation-cabs/', key: 'outstation' },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'How do I book a cab with C Taxi Services in Coimbatore?',
    answer:
      'Call +91 90892 23344 or send a WhatsApp message with your pickup location, drop point, and travel time. Our Coimbatore dispatch desk confirms your cab and driver details directly.',
  },
  {
    question: 'What areas in Coimbatore do you cover for local pickup?',
    answer:
      'We operate across Gandhipuram, RS Puram, Peelamedu, Saravanampatti, Singanallur, Hopes College, Vadavalli, Ukkadam, Coimbatore Junction, and Coimbatore International Airport (CJB).',
  },
  {
    question: 'What types of vehicles are available?',
    answer:
      'You can book a 4-seater Prime Sedan (Maruti Dzire, Toyota Etios, Hyundai Aura), a 6-seater SUV (Maruti Ertiga, Kia Carens), or a 7-seater Toyota Innova Crysta based on passenger and luggage needs.',
  },
  {
    question: 'Do you provide both one-way and round-trip outstation taxis?',
    answer:
      'Yes. We offer one-way drops, round-trip outstation cabs, and multi-day long-distance taxi travel from Coimbatore across Tamil Nadu, Kerala, and Karnataka.',
  },
  {
    question: 'What payment methods are accepted after the ride?',
    answer:
      'You can pay directly via UPI (Google Pay, PhonePe, Paytm), bank transfer, or cash upon trip completion. GST receipts are provided on request.',
  },
];

export const LOCAL_FAQS: FaqItem[] = [
  {
    question: 'How is a local taxi fare calculated in Coimbatore?',
    answer:
      'For Prime Sedan point-to-point city rides, our standard local tariff is ₹100 base fare plus ₹30/km with no peak-hour surge. Hourly rental packages are also available from ₹350/hour for Sedan and ₹500/hour for SUV. Call us for a quick quote on your route.',
  },
  {
    question: 'Can I book a local taxi for Coimbatore Airport (CJB) pickup or drop?',
    answer:
      'Yes. We provide 24/7 airport drops and terminal pickups at Coimbatore International Airport (CJB) from Peelamedu, Gandhipuram, RS Puram, Saravanampatti, and surrounding localities.',
  },
  {
    question: 'Can I keep the cab for multiple stops like shopping or hospital visits?',
    answer:
      'Yes. Our hourly packages (2 hr, 4 hr, 8 hr, or 12 hr) let you keep the car and driver with you for Cross Cut Road shopping, clinic appointments, or corporate meetings across Coimbatore.',
  },
  {
    question: 'How soon can a cab reach my doorstep in Coimbatore?',
    answer:
      'With cabs positioned across key city hubs including Gandhipuram, Peelamedu, RS Puram, and Saravanampatti, local dispatches typically arrive within 10 to 15 minutes depending on traffic.',
  },
];

export const OUTSTATION_FAQS: FaqItem[] = [
  {
    question: 'How do I get an exact fare quote for my outstation trip?',
    answer:
      'Call +91 90892 23344 or message us on WhatsApp with your destination, travel dates, one-way or round-trip preference, and passenger count. Our desk shares a clear fare breakdown before confirming your booking.',
  },
  {
    question: 'What are your standard outstation tariff guidelines?',
    answer:
      'For Prime Sedan, one-way drops start at ₹15/km (minimum 130 km, ₹500 driver allowance) and round-trip day rentals are ₹2,000/day plus ₹12/km (minimum 100 km/day). For 6-seater Family SUV, one-way drops start at ₹22/km (minimum 130 km, ₹600 driver allowance). Innova Crysta and custom itineraries are quoted on request.',
  },
  {
    question: 'Do you provide hill-experienced drivers for Nilgiris and mountain routes?',
    answer:
      'Yes. Our chauffeurs have extensive highway and ghat-road experience for routes from Coimbatore to Ooty, Coonoor, Valparai, Kodaikanal, and Munnar.',
  },
  {
    question: 'Are tolls, state permits, and parking included in the base per-km rate?',
    answer:
      'Highway tolls, interstate permits (where applicable), and parking tickets are billed at actuals as per official receipts. Everything is clarified upfront when you enquire.',
  },
];

export interface FleetSummary {
  id: string;
  name: string;
  models: string;
  passengers: string;
  luggage: string;
  useCase: string;
  image: string;
  alt: string;
}

export const VERIFIED_FLEET: FleetSummary[] = [
  {
    id: 'sedan',
    name: 'Prime Sedan',
    models: 'Maruti Dzire · Toyota Etios · Hyundai Aura',
    passengers: 'Up to 4 passengers',
    luggage: '3 standard bags',
    useCase: 'Daily local rides, solo or couple airport transfers, and economical one-way drops.',
    image: '/images/fleet/fleet-prime-sedan.webp',
    alt: 'White Prime Sedan commercial cab available for Coimbatore local and outstation bookings',
  },
  {
    id: 'suv',
    name: 'Spacious SUV (6-Seater)',
    models: 'Maruti Ertiga · Kia Carens',
    passengers: 'Up to 6 passengers',
    luggage: '4 bags + cabin space',
    useCase: 'Family travel, group airport pickups with extra suitcases, and hill-station trips.',
    image: '/images/fleet/fleet-family-suv.webp',
    alt: 'White 6-seater family SUV cab operated by C Taxi Services in Coimbatore',
  },
  {
    id: 'crysta',
    name: 'Toyota Innova Crysta',
    models: 'Toyota Innova Crysta / Hycross',
    passengers: 'Up to 7 passengers',
    luggage: '5 large suitcases',
    useCase: 'Executive travel, multi-day highway journeys, and comfortable family outstation tours.',
    image: '/images/fleet/fleet-innova-crysta.webp',
    alt: 'White Toyota Innova Crysta executive SUV cab for long-distance travel from Coimbatore',
  },
];

export interface PageMeta {
  path: string;
  canonical: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  preloadImage?: string;
  faqs?: FaqItem[];
}

export function buildJsonLd(meta: PageMeta): string {
  const graph: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'TaxiService',
      '@id': `${SITE_URL}/#taxiservice`,
      name: BRAND_NAME,
      alternateName: 'C Taxi Coimbatore',
      url: meta.canonical,
      description: meta.description,
      telephone: PHONE_E164,
      image: `${SITE_URL}${meta.ogImage}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Avinashi Road, Peelamedu & Gandhipuram',
        addressLocality: 'Coimbatore',
        addressRegion: 'Tamil Nadu',
        postalCode: '641004',
        addressCountry: 'IN',
      },
      areaServed: [
        'Coimbatore',
        'Gandhipuram',
        'RS Puram',
        'Peelamedu',
        'Saravanampatti',
        'Singanallur',
        'Coimbatore International Airport',
        'Ooty',
        'Tiruppur',
        'Pollachi',
        'Palakkad',
        'Erode',
        'Salem',
        'Madurai',
      ],
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    },
  ];

  if (meta.faqs && meta.faqs.length > 0) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: meta.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return JSON.stringify(graph);
}

export const HOME_META: PageMeta = {
  path: '/',
  canonical: `${SITE_URL}/`,
  title: 'C Taxi Services Coimbatore | Local Taxi, Airport & Outstation Cabs',
  description:
    'Book comfortable local rides, Coimbatore airport transfers, and outstation cabs with C Taxi Services. Call +91 90892 23344 or WhatsApp for quick booking and enquiries.',
  ogTitle: 'C Taxi Services — Your Trusted Taxi Service in Coimbatore',
  ogDescription:
    'Local taxi, CJB airport transfers, one-way drops and round-trip outstation cabs from Coimbatore. Call 90892 23344 or book on WhatsApp.',
  ogImage: '/images/seo/ctaxi-og-banner.webp',
  preloadImage: '/images/fleet/home-hero-1280.webp',
  faqs: HOME_FAQS,
};

export const LOCAL_META: PageMeta = {
  path: '/local-taxi/',
  canonical: `${SITE_URL}/local-taxi/`,
  title: 'Call Taxi in Coimbatore | Local Taxi Service | C Taxi',
  description:
    'Book a local taxi in Coimbatore with C Taxi Services for city rides, business trips, shopping, hourly packages, and Coimbatore Airport (CJB) transfers. Call 90892 23344.',
  ogTitle: 'Call Taxi in Coimbatore | Local Taxi Service | C Taxi',
  ogDescription:
    'Convenient local call taxi across Gandhipuram, RS Puram, Peelamedu, Saravanampatti & CJB Airport. Call 90892 23344 or book on WhatsApp.',
  ogImage: '/images/fleet/local-hero-1280.webp',
  preloadImage: '/images/fleet/local-hero-1280.webp',
  faqs: LOCAL_FAQS,
};

export const OUTSTATION_META: PageMeta = {
  path: '/outstation-cabs/',
  canonical: `${SITE_URL}/outstation-cabs/`,
  title: 'Outstation Taxi from Coimbatore | One Way & Round Trip | C Taxi',
  description:
    'Enquire about one-way drops, round trips, and comfortable long-distance outstation taxi travel from Coimbatore with C Taxi Services. Call +91 90892 23344.',
  ogTitle: 'Outstation Taxi from Coimbatore | One Way & Round Trip | C Taxi',
  ogDescription:
    'One-way drops, round trips and multi-day outstation cabs from Coimbatore across Tamil Nadu, Kerala & Karnataka. Call 90892 23344.',
  ogImage: '/images/fleet/outstation-hero-1280.webp',
  preloadImage: '/images/fleet/outstation-hero-1280.webp',
  faqs: OUTSTATION_FAQS,
};
