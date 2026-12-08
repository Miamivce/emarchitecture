export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://em-architecture.com/#organization',
        name: 'EM Architecture',
        url: 'https://em-architecture.com',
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
        '@id': 'https://em-architecture.com/#service',
        name: 'EM Architecture',
        image: ['https://em-architecture.com/og-image.jpg', 'https://em-architecture.com/images/about-portrait.jpg'],
        logo: 'https://em-architecture.com/icon.png',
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
        url: 'https://em-architecture.com',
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
        '@id': 'https://em-architecture.com/#website',
        url: 'https://em-architecture.com',
        name: 'EM Architecture',
        description: 'High-end architectural design studio',
        publisher: {
          '@id': 'https://em-architecture.com/#organization',
        },
        inLanguage: 'en',
      },
      {
        '@type': 'WebPage',
        '@id': 'https://em-architecture.com/#webpage',
        url: 'https://em-architecture.com',
        name: 'EM Architecture | Architect in Brasschaat & Antwerp',
        isPartOf: {
          '@id': 'https://em-architecture.com/#website',
        },
        about: {
          '@id': 'https://em-architecture.com/#organization',
        },
        description:
          'High-end architectural design studio in Brasschaat and Antwerp. Exceptional residential and commercial architecture with a focus on timeless, sophisticated design.',
        inLanguage: 'en',
      },
      {
        '@type': 'Service',
        '@id': 'https://em-architecture.com/#service-residential',
        serviceType: 'Residential Architecture',
        provider: {
          '@id': 'https://em-architecture.com/#organization',
        },
        areaServed: ['Brasschaat', 'Antwerp', 'Belgium'],
        description: 'High-end residential architectural design services',
      },
      {
        '@type': 'Service',
        '@id': 'https://em-architecture.com/#service-commercial',
        serviceType: 'Commercial Design',
        provider: {
          '@id': 'https://em-architecture.com/#organization',
        },
        areaServed: ['Brasschaat', 'Antwerp', 'Belgium'],
        description: 'Sophisticated commercial architectural design',
      },
      {
        '@type': 'Service',
        '@id': 'https://em-architecture.com/#service-renovation',
        serviceType: 'Renovation & Restoration',
        provider: {
          '@id': 'https://em-architecture.com/#organization',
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
