import { Providers } from '@/lib/providers';
import { SITE_CONFIG } from '@/lib/constants';
import { getMessages } from 'next-intl/server';
import { getLocale } from 'next-intl/server';
import { JsonLd } from '@/components/seo/json-ld';
import './globals.css';

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <Providers messages={messages} locale={locale}>
          {children}
          <JsonLd />
        </Providers>
      </body>
    </html>
  );
}
