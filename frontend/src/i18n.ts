import { getRequestConfig } from 'next-intl/server';

// Can be imported from a separate file
export const locales = ['fr', 'en'] as const;
export const defaultLocale = 'fr' as const;

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  // If locale is not valid, use the default locale (middleware handles invalid URLs)
  const validLocale = locales.includes(locale as any) ? locale : defaultLocale;

  return {
    locale: validLocale as string,
    messages: (await import(`./messages/${validLocale}.json`)).default
  };
});