import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function middleware(request: NextRequest) {
  // Get the auth token from cookies
  const token = request.cookies.get('auth-token')?.value;

  // Define protected routes
  const protectedRoutes = ['/admin', '/api/audio', '/api/links'];
  const isProtectedRoute = protectedRoutes.some(route => 
    request.nextUrl.pathname.startsWith(route)
  );

  // If accessing protected route without token, redirect to login
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If token exists, verify it
  if (token) {
    try {
      // Decode the token (in production, use proper JWT verification)
      const decoded = JSON.parse(Buffer.from(token, 'base64').toString());
      
      // Check if token is expired (simple check - in production, use JWT exp)
      const now = Date.now();
      const tokenAge = now - decoded.timestamp;
      const maxAge = 24 * 60 * 60 * 1000; // 24 hours

      if (tokenAge > maxAge) {
        // Token expired
        const response = NextResponse.redirect(new URL('/login', request.url));
        response.cookies.delete('auth-token');
        return response;
      }

      // Verify user still exists and is admin
      const user = await db.user.findUnique({
        where: { id: decoded.userId },
      });

      if (!user || user.role !== 'admin') {
        // User not found or not admin
        const response = NextResponse.redirect(new URL('/login', request.url));
        response.cookies.delete('auth-token');
        return response;
      }

      // Add user info to request headers for API routes
      if (request.nextUrl.pathname.startsWith('/api/')) {
        const requestHeaders = new Headers(request.headers);
        requestHeaders.set('user-id', decoded.userId);
        requestHeaders.set('user-email', decoded.email);
        requestHeaders.set('user-role', decoded.role);

        return NextResponse.next({
          request: {
            headers: requestHeaders,
          },
        });
      }
    } catch (error) {
      // Invalid token
      const response = NextResponse.redirect(new URL('/login', request.url));
      response.cookies.delete('auth-token');
      return response;
    }
  }

  // If accessing login page with valid token, redirect to admin
  if (token && request.nextUrl.pathname === '/login') {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|public/).*)',
  ],
};