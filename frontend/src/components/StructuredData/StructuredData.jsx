/**
 * Composant pour les données structurées SEO (JSON-LD)
 * Améliore le référencement avec les rich snippets Google
 */
const StructuredData = () => {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'DJ BEN',
    alternateName: 'Benoit Maillot',
    description: 'Développeur Web Full-Stack & DJ basé à La Réunion',
    url: 'https://djben.dev',
    image: 'https://djben.dev/og-image.svg',
    sameAs: [
      'https://github.com/ben97100',
      'https://linkedin.com/in/benoit-maillot-5551bb347',
    ],
    jobTitle: ['Web Developer', 'DJ'],
    worksFor: {
      '@type': 'Organization',
      name: 'Freelance',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Saint-Denis',
      addressRegion: 'La Réunion',
      addressCountry: 'FR',
    },
    knowsAbout: [
      'Web Development',
      'React',
      'Node.js',
      'JavaScript',
      'Python',
      'DJing',
      'Music Production',
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'DJ BEN Portfolio',
    description: 'Portfolio de DJ BEN - Développeur Web Full-Stack & DJ à La Réunion',
    url: 'https://djben.dev',
    author: {
      '@type': 'Person',
      name: 'DJ BEN',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://djben.dev/?search={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'DJ BEN - Développeur & DJ',
    description: 'Services de développement web et prestations DJ à La Réunion',
    url: 'https://djben.dev',
    telephone: '+262692XXXXXX',
    email: 'contact@djben.dev',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Saint-Denis',
      addressRegion: 'La Réunion',
      postalCode: '97400',
      addressCountry: 'FR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -20.8789,
      longitude: 55.4481,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    priceRange: '€€',
    serviceType: ['Web Development', 'DJ Services'],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Accueil',
        item: 'https://djben.dev',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Projets',
        item: 'https://djben.dev/#projects',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Contact',
        item: 'https://djben.dev/#contact',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
};

export default StructuredData;
