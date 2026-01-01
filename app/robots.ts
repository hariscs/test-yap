import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { getToolConfigById } from '@/lib/toolConfigs';

export const runtime = 'edge';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const headersList = await headers();

  // Try multiple methods to get hostname (important for different deployment platforms and crawlers)
  const hostname =
    headersList.get('x-forwarded-host') ||  // Cloudflare, Vercel, most reverse proxies
    headersList.get('host') ||               // Standard HTTP host header
    'www.yappdf.ai';                         // Fallback

  // Parse subdomain from hostname
  let subdomainId = 'general';
  const parts = hostname.split('.');

  // Check if we have a subdomain (e.g., finance.yappdf.ai has 3+ parts)
  if (parts.length >= 3) {
    const firstPart = parts[0];
    // Ensure it's not 'www' and is a valid subdomain
    if (firstPart && firstPart !== 'www') {
      subdomainId = firstPart;
    }
  }

  const toolConfig = getToolConfigById(subdomainId);

  // Determine the base URL based on subdomain
  const subdomain = toolConfig.subdomain === 'general' ? 'www' : toolConfig.subdomain;
  const baseUrl = `https://${subdomain}.yappdf.ai`;

  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/sitemap.xml',  // Explicitly allow sitemap.xml
          '/*.css$',       // Allow CSS for proper page rendering
          '/*.js$',        // Allow JS for proper page rendering
        ],
        disallow: [
          '/*.json$',
          // Note: We removed /*.xml$ to avoid blocking sitemap.xml
          // Most XML files are in _next/ or api/ which are already blocked
          '/*.svg$',
          '/*.png$',
          '/*.jpg$',
          '/*.jpeg$',
          '/*.webp$',
          '/*.ico$',
          '/_next/',
          '/api/',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
