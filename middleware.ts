import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isRequestAuthenticated } from '@/lib/auth';

// Rate limiting for API endpoints (in-memory)
const rateLimitBuckets = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT_WINDOW_MS = 15_000; // 15 seconds
const RATE_LIMIT_MAX_REQUESTS = 15;

// Public paths that don't require authentication
// Matched exactly, so '/privacy' does not also open '/privacy-anything'.
const PUBLIC_PATHS = [
  '/login',
  '/privacy',
  '/api/auth/login',
  '/api/auth/signup',
  '/api/auth/logout',
  '/favicon.ico',
  '/favicon.svg',
  '/favicon.png',
  '/apple-touch-icon.png',
];
const PUBLIC_PREFIXES = ['/_next/'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // The new portfolio domain is deliberately isolated from the legacy healthcare
  // backend until private storage and consent gates pass. Only public concept
  // pages are served; no login, records, payments or health APIs on this host.
  const conceptHost = request.nextUrl.hostname === 'times-health.anchit-tandon.com';
  const conceptPath = pathname === '/times-health' || pathname.startsWith('/times-health/');
  if (conceptHost && pathname === '/install/times-health.mobileconfig') return NextResponse.next();
  if (conceptHost && pathname === '/times-health.mobileconfig') {
    const url = request.nextUrl.clone();
    url.pathname = '/install/times-health.mobileconfig';
    return NextResponse.rewrite(url);
  }
  if (conceptHost && ['/download/times-health-android.apk','/download/times-health-ios.ipa'].includes(pathname)) {
    const file = pathname.endsWith('.apk') ? 'times-health-preview.apk' : 'times-health-unsigned.ipa';
    return NextResponse.redirect('https://github.com/Anchit-AI-Hustle/TH-LifeEngine/releases/download/times-health-preview/' + file, 307);
  }
  if (conceptHost && !conceptPath && !pathname.startsWith('/_next/')) {
    const aliases = ['/', '/mobile', '/get', '/install', '/download', '/ios', '/android', '/membership', '/explore', '/case-study', '/deck'];
    if (aliases.includes(pathname)) {
      const url = request.nextUrl.clone();
      url.pathname = pathname === '/' ? '/times-health' : '/times-health' + pathname;
      return NextResponse.rewrite(url);
    }
    return new NextResponse('Not available on the portfolio concept site', { status: 404 });
  }
  if (conceptPath) return NextResponse.next();

  // Check if path is public
  const isPublicPath =
    PUBLIC_PATHS.some(path => pathname === path) ||
    PUBLIC_PREFIXES.some(prefix => pathname.startsWith(prefix));
  const authenticated = await isRequestAuthenticated(request);

  // If not a public path, check authentication
  if (!isPublicPath) {
    if (!authenticated) {
      // API callers get a status they can act on, not a login page.
      if (pathname.startsWith('/api/')) {
        return NextResponse.json({ error: 'Not signed in' }, { status: 401 });
      }
      // Redirect to login page
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // If authenticated and trying to access login page, redirect to home
  if (pathname === '/login' && authenticated) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Rate limiting for /api/v1/plans POST (Custom GPT Actions protection)
  if (
    request.nextUrl.pathname === '/api/v1/plans' &&
    request.method === 'POST'
  ) {
    // Next 16 removed request.ip, so the forwarded header is what is left of
    // it. That header is a list, and the first entry is the client.
    const ip =
      (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() ||
      request.headers.get('x-real-ip') ||
      'anonymous';
    const now = Date.now();
    
    const bucket = rateLimitBuckets.get(ip) || { count: 0, timestamp: now };
    
    // Reset bucket if window has passed
    if (now - bucket.timestamp > RATE_LIMIT_WINDOW_MS) {
      bucket.count = 0;
      bucket.timestamp = now;
    }
    
    bucket.count += 1;
    rateLimitBuckets.set(ip, bucket);
    
    // Check if rate limit exceeded
    if (bucket.count > RATE_LIMIT_MAX_REQUESTS) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again later.' },
        { status: 429 }
      );
    }
  }

  const response = NextResponse.next();

  // Add responsive and performance headers
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // Enable caching for static assets
  if (request.nextUrl.pathname.startsWith('/assets') || 
      request.nextUrl.pathname.startsWith('/_next/static')) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)', // Include API routes
  ],
};
