import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from '@/i18n';

// Middleware pour le routing i18n
const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always',
});

export default function middleware(request: NextRequest) {
  // 1. Protection admin : redirige vers /admin si pas de token
  if (request.nextUrl.pathname.startsWith('/admin')) {
    const token = request.cookies.get('auth_token')?.value;
    if (!token) {
      const loginUrl = new URL('/admin', request.url);
      loginUrl.searchParams.set('redirect', request.nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }
    // Admin route with token → let it through (no locale prefix for admin)
    return NextResponse.next();
  }

  // 2. Toutes les autres routes → middleware i18n (redirige / vers /fr/, etc.)
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    // Routes admin : protégées par auth, pas de préfixe locale
    '/admin/:path*',
    // Routes publiques avec locale
    '/((?!api|_next/static|_next/image|favicon.ico|404|admin|.*\\..*).*)',
  ],
};
