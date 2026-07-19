import { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/constants';
import { locales } from '@/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;

  const routes = [
    '',
    '/a-propos',
    '/services',
    '/services/suivi-evaluation',
    '/services/analyse-donnees',
    '/services/sig-cartographie',
    '/services/enquetes',
    '/services/etudes',
    '/services/formation',
    '/services/assistance-technique',
    '/equipe',
    '/realisations',
    '/publications',
    '/formations',
    '/opportunites',
    '/temoignages',
    '/partenaires',
    '/contact',
  ];

  // Generate sitemap for each locale
  const sitemaps: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${baseUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: route === '' ? ('daily' as const) : ('weekly' as const),
      priority: route === '' ? 1 : 0.8,
    }))
  );

  return sitemaps;
}
