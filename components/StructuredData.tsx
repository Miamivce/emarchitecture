export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://emarchitecture.be/#organization',
        name: 'EM Architecture',
        url: 'https://emarchitecture.be',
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
        '@id': 'https://emarchitecture.be/#service',
        name: 'EM Architecture',
        image: ['https://emarchitecture.be/og-image.jpg', 'https://emarchitecture.be/images/about-portrait.jpg'],
        logo: 'https://emarchitecture.be/icon.png',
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
        url: 'https://emarchitecture.be',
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
        '@id': 'https://emarchitecture.be/#website',
        url: 'https://emarchitecture.be',
        name: 'EM Architecture',
        description: 'High-end architectural design studio',
        publisher: {
          '@id': 'https://emarchitecture.be/#organization',
        },
        inLanguage: 'en',
      },
      {
        '@type': 'WebPage',
        '@id': 'https://emarchitecture.be/#webpage',
        url: 'https://emarchitecture.be',
        name: 'EM Architecture | Architect in Brasschaat & Antwerp',
        isPartOf: {
          '@id': 'https://emarchitecture.be/#website',
        },
        about: {
          '@id': 'https://emarchitecture.be/#organization',
        },
        description:
          'High-end architectural design studio in Brasschaat and Antwerp. Exceptional residential and commercial architecture with a focus on timeless, sophisticated design.',
        inLanguage: 'en',
      },
      {
        '@type': 'Service',
        '@id': 'https://emarchitecture.be/#service-residential',
        serviceType: 'Residential Architecture',
        provider: {
          '@id': 'https://emarchitecture.be/#organization',
        },
        areaServed: ['Brasschaat', 'Antwerp', 'Belgium'],
        description: 'High-end residential architectural design services',
      },
      {
        '@type': 'Service',
        '@id': 'https://emarchitecture.be/#service-commercial',
        serviceType: 'Commercial Design',
        provider: {
          '@id': 'https://emarchitecture.be/#organization',
        },
        areaServed: ['Brasschaat', 'Antwerp', 'Belgium'],
        description: 'Sophisticated commercial architectural design',
      },
      {
        '@type': 'Service',
        '@id': 'https://emarchitecture.be/#service-renovation',
        serviceType: 'Renovation & Restoration',
        provider: {
          '@id': 'https://emarchitecture.be/#organization',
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
