/**
 * Dynamic ads.txt route
 * Serves ads.txt for all subdomains
 *
 * Important: This ensures ads.txt is accessible on all subdomains:
 * - www.yappdf.ai/ads.txt
 * - finance.yappdf.ai/ads.txt
 * - legal.yappdf.ai/ads.txt
 * - etc.
 */

import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function GET() {
  // Google AdSense ads.txt entry
  // Format: <advertising_system>, <publisher_id>, <account_type>, <certification_authority_id>
  const adsTxtContent = `google.com, pub-6380651680439965, DIRECT, f08c47fec0942fa0`;

  return new NextResponse(adsTxtContent, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400', // Cache for 24 hours
      'CDN-Cache-Control': 'public, max-age=86400',
    },
  });
}
