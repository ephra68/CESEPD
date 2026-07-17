'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales } from '@/i18n';
import { cn } from '@/lib/utils';

function replaceLocale(pathname: string, locale: string) {
  // pathname patterns: /fr/..., /en/..., or /...
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return `/${locale}`;
  const [maybeLocale, ...rest] = parts;
  if (locales.includes(maybeLocale as any)) {
    return `/${locale}${rest.length ? '/' + rest.join('/') : ''}`;
  }
  return `/${locale}${pathname.startsWith('/') ? '' : '/'}${pathname}`;
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const pathname = usePathname() || '/';

  const targetByLocale = useMemo(() => {
    return locales.map((l) => ({ locale: l, href: replaceLocale(pathname, l) }));
  }, [pathname]);

  return (
    <div
      className={cn(
        'flex items-center rounded-md border border-border bg-background/50 overflow-hidden',
        className
      )}
      role="navigation"
      aria-label="Language selector"
    >
      {targetByLocale.map(({ locale, href }, idx) => {
        // Simple active heuristic: current URL starts with /{locale}
        const active = pathname === `/${locale}` || pathname.startsWith(`/${locale}/`);

        return (
          <Link
            key={locale}
            href={href}
            className={cn(
              'px-2.5 py-1.5 text-xs font-medium transition-colors',
              active
                ? 'bg-primary text-primary-foreground'
                : idx === 0
                  ? 'text-muted-foreground hover:text-primary hover:bg-accent'
                  : 'text-muted-foreground hover:text-primary hover:bg-accent',
              idx > 0 && 'border-l border-border'
            )}
          >
            {locale.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}

