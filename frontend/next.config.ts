import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n.ts');

const nextConfig: NextConfig = {
  // Allow dev origin for network access
  allowedDevOrigins: ['192.168.100.58'],
  
  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  
  // i18n configuration
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
  },
};

export default withNextIntl(nextConfig);