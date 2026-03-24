import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Simple in-memory rate limiting mechanism for PoC (for production use Upstash/Redis)
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();
const LIMIT = 100; // max requests per window
const WINDOW_MS = 60 * 1000; // 1 minute window

export default async function proxy(request: NextRequest) {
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

  // 2. Supabase Session Management
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // This refreshes the session if needed
  await supabase.auth.getUser()

  // 3. Security Headers
  // Add security headers to the final response
  supabaseResponse.headers.set('X-DNS-Prefetch-Control', 'on');
  supabaseResponse.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  supabaseResponse.headers.set('X-Frame-Options', 'SAMEORIGIN');
  supabaseResponse.headers.set('X-Content-Type-Options', 'nosniff');
  supabaseResponse.headers.set('Referrer-Policy', 'origin-when-cross-origin');
  supabaseResponse.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

  return supabaseResponse;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
