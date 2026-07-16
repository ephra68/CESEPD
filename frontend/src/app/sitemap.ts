import { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/constants';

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

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}