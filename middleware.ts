import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { PUBLIC_ROUTES, PROTECTED_ROUTES, ROUTES, AUTH_CONFIG } from '@/constants';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Get token from cookies or headers
  const token = request.cookies.get(AUTH_CONFIG.TOKEN_KEY)?.value || 
               request.headers.get('authorization')?.replace('Bearer ', '');

  // Check if the current path is a public route
  const isPublicRoute = PUBLIC_ROUTES.some(route => {
    if (route === '/') return pathname === '/';
    return pathname.startsWith(route);
  });

  // Check if the current path is a protected route
  const isProtectedRoute = PROTECTED_ROUTES.some(route => {
    return pathname.startsWith(route);
  });

  // Check if it's a dashboard route (requires role-based access)
  const isDashboardRoute = pathname.startsWith('/dashboard');

  // If user is not authenticated and trying to access protected route
  if (!token && (isProtectedRoute || isDashboardRoute)) {
    // Store the attempted URL for redirect after login
    const redirectUrl = new URL(ROUTES.SIGNIN, request.url);
    redirectUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(redirectUrl);
  }

  // If user is authenticated and trying to access auth pages
  if (token && (pathname.startsWith('/auth/signin') || pathname.startsWith('/auth/signup'))) {
    return NextResponse.redirect(new URL(ROUTES.DASHBOARD, request.url));
  }

  // For dashboard routes, we'll handle role-based access in the layout components
  // since we need to decode the JWT to get user role, which is better done client-side
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
