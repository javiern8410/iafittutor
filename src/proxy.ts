import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { createServerClient } from '@supabase/ssr';

const intlMiddleware = createMiddleware(routing);

export default async function middleware(request: NextRequest) {
  // 1. next-intl middleware
  let response = intlMiddleware(request);

  // Fix: hreflang x-default URL should not point to redirecting URLs (e.g. without locale prefix)
  // as it returns 307. Point x-default to the default locale page (e.g. /en/...) instead.
  const linkHeader = response.headers.get('link');
  if (linkHeader) {
    const parts = linkHeader.split(',');
    let defaultLocaleUrl: string | null = null;
    let xDefaultIndex = -1;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i].trim();
      if (part.includes('hreflang="en"')) {
        const match = part.match(/<([^>]+)>/);
        if (match) {
          defaultLocaleUrl = match[1];
        }
      }
      if (part.includes('hreflang="x-default"')) {
        xDefaultIndex = i;
      }
    }

    if (defaultLocaleUrl && xDefaultIndex !== -1) {
      parts[xDefaultIndex] = parts[xDefaultIndex].replace(/<[^>]+>/, `<${defaultLocaleUrl}>`);
      response.headers.set('link', parts.join(', '));
    }
  }

  // 2. Supabase Session Management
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

  // 3. Security Headers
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
