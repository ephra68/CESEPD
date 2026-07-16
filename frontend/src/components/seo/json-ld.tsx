import { SITE_CONFIG } from '@/lib/constants';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  email: SITE_CONFIG.email,
  telephone: SITE_CONFIG.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE_CONFIG.address,
    addressCountry: 'TD',
  },
  sameAs: [
    SITE_CONFIG.social.linkedin,
    SITE_CONFIG.social.facebook,
    SITE_CONFIG.social.twitter,
    SITE_CONFIG.social.youtube,
  ],
  foundingDate: '2009',
  numberOfEmployees: {
    '@type': 'QuantitativeValue',
    minValue: 50,
    maxValue: 100,
  },
  areaServed: {
    '@type': 'Country',
    name: 'Tchad',
  },
  knowsAbout: [
    'Suivi-évaluation',
    'Analyse de données',
    'SIG',
    'Cartographie',
    'Développement',
    'Formation',
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
    />
  );
}