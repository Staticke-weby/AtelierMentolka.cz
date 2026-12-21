import { SITE, type EventEntry } from './site';

const abs = (path: string) => new URL(path, SITE.url).toString();

const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'EventVenue'],
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: 'Mentolka',
  url: `${SITE.url}/`,
  logo: abs('/images/logo-okrouhle.png'),
  image: [abs('/images/atelier-hlavni.webp'), abs('/images/atelier-bar.webp'), abs('/images/terasa.webp')],
  description:
    'Atelier Mentolka je multifunkční prostor v Tuřanech u Slaného pro kreativní kurzy, workshopy, firemní akce, oslavy a pronájem. Pořádáme kurzy macramé, mozaiky, kaligrafie, líčení, zdobení dortů a další.',
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: '$$',
  currenciesAccepted: 'CZK',
  paymentAccepted: 'Hotově, kartou, bankovním převodem',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Tuřany 77',
    addressLocality: 'Tuřany u Slaného',
    postalCode: '273 79',
    addressCountry: 'CZ',
  },
  areaServed: [
    'Tuřany u Slaného',
    'Slaný',
    'Kladno',
    'Praha',
    'Kralupy nad Vltavou',
    'Louny',
    'Rakovník',
    'Mělník',
    'Litoměřice',
    'Žatec',
    'Beroun',
    'Středočeský kraj',
    'Ústecký kraj',
  ],
  hasMap: SITE.map,
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 50.2319175,
    longitude: 14.0295675,
  },
  sameAs: [SITE.facebook],
  founder: [
    { '@type': 'Person', name: 'Kamila Baloun' },
    { '@type': 'Person', name: 'Petr Baloun' },
  ],
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Wi-Fi', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'TV 163 cm', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Kávovar', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Kuchyňka a bar', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Krb', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Krytá terasa', value: true },
  ],
};

export function localBusinessSchema() {
  return LOCAL_BUSINESS_SCHEMA;
}

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: `${SITE.url}/`,
  inLanguage: 'cs-CZ',
  publisher: { '@id': `${SITE.url}/#organization` },
};

export function websiteSchema() {
  return WEBSITE_SCHEMA;
}

export function breadcrumbSchema(items: { name: string; url?: string; href?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: abs(item.url ?? item.href ?? '/'),
    })),
  };
}

export function faqSchema(faq: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function eventSchema(event: EventEntry, eventUrl: string, categoryName?: string) {
  const d = event.data;
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: d.title,
    alternateName: d.headline && d.headline !== d.title ? d.headline : undefined,
    description: d.seoDescription,
    startDate: d.date.toISOString(),
    endDate: d.end.toISOString(),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    inLanguage: 'cs-CZ',
    url: eventUrl,
    image: [abs(d.ogImage ?? d.poster)],
    keywords: d.keywords.join(', '),
    location: {
      '@type': 'Place',
      name: 'Atelier Mentolka',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Tuřany 77',
        addressLocality: 'Tuřany u Slaného',
        postalCode: '273 79',
        addressCountry: 'CZ',
      },
    },
    organizer: { '@id': `${SITE.url}/#organization` },
    performer: {
      '@type': 'Person',
      name: d.lecturer,
    },
    maximumAttendeeCapacity: undefined,
  };

  if (typeof d.price === 'number') {
    schema.offers = {
      '@type': 'Offer',
      price: d.price,
      priceCurrency: 'CZK',
      availability: d.soldOut ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
      url: eventUrl,
      category: categoryName ?? d.category,
      description: d.priceLabel ?? d.title,
      validThrough: d.bookingDeadline ? d.bookingDeadline.toISOString() : undefined,
    };
  }

  // strip undefined values so the JSON-LD output stays clean
  Object.keys(schema).forEach((key) => {
    if (schema[key] === undefined) delete schema[key];
  });

  return schema;
}

export function productSchema(
  painting: { title: string; price: number; dimensions: string; image: string; available: boolean; seoDescription?: string },
  productUrl: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${painting.title} – originální obraz ${painting.dimensions}`,
    description:
      painting.seoDescription ??
      `Originální ručně malovaný obraz ${painting.title} od Aleny, rozměry ${painting.dimensions}. K dostání v Atelieru Mentolka.`,
    image: [abs(painting.image)],
    url: productUrl,
    brand: { '@type': 'Brand', name: 'Atelier Mentolka' },
    offers: {
      '@type': 'Offer',
      price: painting.price,
      priceCurrency: 'CZK',
      availability: painting.available ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
      url: productUrl,
      seller: { '@id': `${SITE.url}/#organization` },
      itemCondition: 'https://schema.org/NewCondition',
    },
  };
}

export function itemListSchema(name: string, items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: abs(item.url),
    })),
  };
}
