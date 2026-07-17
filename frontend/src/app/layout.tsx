import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/lib/providers';
import { SITE_CONFIG } from '@/lib/constants';
import { getMessages } from 'next-intl/server';
import { getLocale } from 'next-intl/server';
import { JsonLd } from '@/components/seo/json-ld';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.name,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    'CESEPD',
    'suivi-évaluation',
    'monitoring and evaluation',
    'Tchad',
    'analyse de données',
    'SIG',
    'cartographie',
    'développement',
    'Power BI',
    'KoboToolbox',
    'études de référence',
    'baseline',
    'endline',
  ],
  authors: [{ name: SITE_CONFIG.name }],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/images/logo/logo.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/images/logo/logo.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: SITE_CONFIG.url,
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: '/images/logo/logo.png',
        width: 512,
        height: 512,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    images: ['/images/logo/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-verification-code',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={inter.className}>
        <Providers messages={messages} locale={locale}>
          {children}
          <JsonLd />
        </Providers>
      </body>
    </html>
  );
}