/**
 * Next.js Middleware for Subdomain Routing
 *
 * This middleware detects the subdomain and stores it in headers
 * so that pages and API routes can access tool-specific configurations.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Get hostname from request
  const hostname = request.headers.get('host') || '';

  // Extract subdomain
  let subdomain = 'general';

  // Handle localhost
  if (hostname.includes('localhost') || hostname.includes('127.0.0.1')) {
    // Check for subdomain in localhost (e.g., legal.localhost:3000)
    const parts = hostname.split('.');
    if (parts.length > 1 && parts[0] !== 'localhost' && parts[0] !== '127') {
      subdomain = parts[0];
    }
  } else {
    // Production: Extract subdomain from hostname
    const parts = hostname.split('.');

    if (parts.length >= 2) {
      const firstPart = parts[0];

      // Map known subdomains
      if (firstPart && firstPart !== 'www' && parts.length > 2) {
        subdomain = firstPart;
      }
    }
  }

  // Create response
  const response = NextResponse.next();

  // Add subdomain to headers so it's accessible in pages and API routes
  response.headers.set('x-yappdf-subdomain', subdomain);

  return response;
}

// Configure which paths the middleware runs on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.gif|.*\\.svg).*)',
    '/sitemap.xml',  // Explicitly match sitemap for subdomain detection
    '/robots.txt',   // Explicitly match robots for subdomain detection
  ],
};
