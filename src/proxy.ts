import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { createServerClient } from '@supabase/ssr';

// Simple in-memory rate limiting mechanism for PoC (for production use Upstash/Redis)
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();
const LIMIT = 100; // max requests per window
const WINDOW_MS = 60 * 1000; // 1 minute window

const intlMiddleware = createMiddleware(routing);

export default async function middleware(request: NextRequest) {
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

  // 2. next-intl middleware
  let response = intlMiddleware(request);

  // 3. Supabase Session Management
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  await supabase.auth.getUser();

  // 4. Security Headers
  response.headers.set('X-DNS-Prefetch-Control', 'on');
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

  return response;
}

export const config = {
  matcher: ['/', '/(es|en)/:path*', '/((?!api|_next|_vercel|images|.*\\..*).*)']
};
