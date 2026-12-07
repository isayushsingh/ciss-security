import { dictionaries, type Lang } from '@/i18n/dictionaries';
import { LANG_PATH, PHONE_DISPLAY, PUBLIC_EMAIL, SITE_URL } from '@/i18n/config';

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * Structured data for search engines: the local business (name, address, phone,
 * hours, location, services), the website, this page, and its FAQ.
 */
export default function JsonLd({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const en = dictionaries.en;
  const pageUrl = lang === 'en' ? SITE_URL : `${SITE_URL}${LANG_PATH[lang]}`;
  const inLanguage = lang === 'hi' ? 'hi-IN' : 'en-IN';
  const telephone = PHONE_DISPLAY.replace(/\s/g, '');

  const business = {
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': BUSINESS_ID,
    name: 'Civil Industrial Security Services',
    alternateName: ['CISS', 'CISS Kanpur', 'सिविल इंडस्ट्रियल सिक्योरिटी सर्विसेज़'],
    description: en.meta.description,
    slogan: 'Uncompromising security guard services in Kanpur',
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    image: [
      `${SITE_URL}/assets/header.jpg`,
      `${SITE_URL}/gallery/13.png`,
      `${SITE_URL}/gallery/19.png`,
    ],
    telephone,
    email: PUBLIC_EMAIL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Hargovind Niwas, 128/558, K-Block, Kidwai Nagar',
      addressLocality: 'Kanpur',
      addressRegion: 'Uttar Pradesh',
      postalCode: '208011',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 26.42792418641826,
      longitude: 80.32400979511384,
    },
    hasMap: 'https://maps.google.com/?cid=860095400449490207',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone,
        email: PUBLIC_EMAIL,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Kanpur' },
      { '@type': 'State', name: 'Uttar Pradesh' },
    ],
    foundingDate: '2004',
    founder: { '@type': 'Person', name: 'S.P. Singh Rawat', jobTitle: 'Founder' },
    knowsLanguage: ['en', 'hi'],
    knowsAbout: ['Security guard services', 'PSARA', 'Industrial security', 'Event security', 'VIP protection'],
    priceRange: '₹₹',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Security services in Kanpur',
      itemListElement: en.services.items.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.description,
          serviceType: 'Security guard service',
          areaServed: { '@type': 'City', name: 'Kanpur' },
          provider: { '@id': BUSINESS_ID },
        },
      })),
    },
    sameAs: ['https://www.facebook.com/cisskanpur', 'https://instagram.com/cisskanpur'],
  };

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: 'CISS Kanpur',
        inLanguage: ['en-IN', 'hi-IN'],
        publisher: { '@id': BUSINESS_ID },
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': BUSINESS_ID },
        primaryImageOfPage: `${SITE_URL}/assets/header.jpg`,
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage,
        mainEntity: t.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
    />
  );
}
