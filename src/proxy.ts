import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Simple in-memory rate limiting mechanism for PoC (for production use Upstash/Redis)
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();
const LIMIT = 100; // max requests per window
const WINDOW_MS = 60 * 1000; // 1 minute window

export default function proxy(request: NextRequest) {
  // 1. Rate Limiting (DDoS Protection measure on API routes)
  if (request.nextUrl.pathname.startsWith('/api')) {
    const ip = request.headers.get("x-forwarded-for") ?? '127.0.0.1';
    
    const now = Date.now();
    const mapData = rateLimitMap.get(ip);
    
    if (!mapData || now - mapData.lastReset > WINDOW_MS) {
      rateLimitMap.set(ip, { count: 1, lastReset: now });
    } else {
      if (mapData.count >= LIMIT) {
        return new NextResponse('Too Many Requests. Rate limit exceeded.', { status: 429 });
      }
      mapData.count++;
    }
  }

  // 2. Clone the request headers
  const requestHeaders = new Headers(request.headers);

  // 3. Security Headers
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  // Add security headers
  response.headers.set('X-DNS-Prefetch-Control', 'on');
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
