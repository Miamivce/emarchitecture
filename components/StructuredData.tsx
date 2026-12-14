import { DICT, PATH, SITE, type Lang } from '@/lib/i18n';

export default function StructuredData({ lang }: { lang: Lang }) {
  const m = DICT[lang].meta;
  const page = SITE + PATH[lang];
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://www.em-architecture.com/#organization',
        name: 'EM Architecture',
        url: 'https://www.em-architecture.com',
        email: 'info@em-architecture.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Brasschaat',
          addressRegion: 'Antwerp',
          addressCountry: 'BE',
        },
        areaServed: [
          {
            '@type': 'City',
            name: 'Brasschaat',
          },
          {
            '@type': 'City',
            name: 'Antwerp',
          },
          {
            '@type': 'Country',
            name: 'Belgium',
          },
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': 'https://www.em-architecture.com/#service',
        name: 'EM Architecture',
        image: ['https://www.em-architecture.com/og-image-2.jpg', 'https://www.em-architecture.com/images/about-portrait.jpg'],
        logo: 'https://www.em-architecture.com/icon.png',
        description:
          'High-end architectural design studio in Brasschaat and Antwerp. Exceptional residential and commercial architecture with a focus on timeless, sophisticated design.',
        priceRange: '€€€',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Brasschaat',
          addressRegion: 'Antwerp',
          addressCountry: 'BE',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 51.2913,
          longitude: 4.4913,
        },
        url: 'https://www.em-architecture.com',
        email: 'info@em-architecture.com',
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00',
        },
        areaServed: [
          'Brasschaat',
          'Antwerp',
          'Antwerpen',
          'Belgium',
          'België',
          'Belgique',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.em-architecture.com/#website',
        url: 'https://www.em-architecture.com',
        name: 'EM Architecture',
        description: 'High-end architectural design studio',
        publisher: {
          '@id': 'https://www.em-architecture.com/#organization',
        },
        inLanguage: ['en', 'nl'],
      },
      {
        '@type': 'WebPage',
        '@id': `${page}#webpage`,
        url: page,
        name: m.title,
        isPartOf: { '@id': 'https://www.em-architecture.com/#website' },
        about: { '@id': 'https://www.em-architecture.com/#organization' },
        description: m.description,
        inLanguage: lang,
      },
      {
        '@type': 'Service',
        '@id': 'https://www.em-architecture.com/#service-residential',
        serviceType: 'Residential Architecture',
        provider: {
          '@id': 'https://www.em-architecture.com/#organization',
        },
        areaServed: ['Brasschaat', 'Antwerp', 'Belgium'],
        description: 'High-end residential architectural design services',
      },
      {
        '@type': 'Service',
        '@id': 'https://www.em-architecture.com/#service-commercial',
        serviceType: 'Commercial Design',
        provider: {
          '@id': 'https://www.em-architecture.com/#organization',
        },
        areaServed: ['Brasschaat', 'Antwerp', 'Belgium'],
        description: 'Sophisticated commercial architectural design',
      },
      {
        '@type': 'Service',
        '@id': 'https://www.em-architecture.com/#service-renovation',
        serviceType: 'Renovation & Restoration',
        provider: {
          '@id': 'https://www.em-architecture.com/#organization',
        },
        areaServed: ['Brasschaat', 'Antwerp', 'Belgium'],
        description: 'Architectural renovation and restoration services',
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
