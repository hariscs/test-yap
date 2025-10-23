import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // SUBDOMAIN ROUTING DISABLED FOR LOCAL TESTING
  // Uncomment when deploying with subdomain support

  /*
  // Get the hostname from the request
  const hostname = request.headers.get('host') || '';

  // Extract subdomain (e.g., chat.yappdf.ai -> chat)
  const subdomain = hostname.split('.')[0];

  // Map subdomains to tool types
  const toolTypeMap: Record<string, string> = {
    legal: 'legal',
    policy: 'policy',
    academic: 'academic',
    resume: 'resume',
    invoice: 'invoice',
    privacy: 'privacy',
    rewrite: 'rewrite',
    summary: 'summary',
    clause: 'clause',
    compare: 'compare',
  };

  // Determine tool type (default to 'chat')
  const toolType = toolTypeMap[subdomain] || 'chat';

  // Create response with tool type header
  const response = NextResponse.next();
  response.headers.set('x-tool-type', toolType);

  return response;
  */

  // For local testing, just pass through
  return NextResponse.next();
}

// Configure which routes to run middleware on
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
};
