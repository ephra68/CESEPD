import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  // Vérifier si la route est protégée
  const isAdminRoute = request.nextUrl.pathname.startsWith('/admin');
  
  if (!isAdminRoute) {
    return NextResponse.next();
  }

  // Récupérer le token depuis les cookies
  const token = request.cookies.get('auth_token')?.value;

  // Si pas de token, rediriger vers login
  if (!token) {
    const loginUrl = new URL('/admin', request.url);
    loginUrl.searchParams.set('redirect', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  // TODO: Vérifier la validité du token avec le backend
  // Pour l'instant, on laisse passer si le token existe
  // À implémenter: appel API pour vérifier le token

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
  ],
};