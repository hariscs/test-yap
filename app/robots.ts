import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { getToolConfigById } from '@/lib/toolConfigs';

export const runtime = 'edge';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const headersList = await headers();

  // Get subdomain from middleware-set header or fallback to host parsing
  let subdomainId = headersList.get('x-yappdf-subdomain') || 'general';

  // Fallback: parse from host if header not set
  if (subdomainId === 'general') {
    const hostname = headersList.get('host') || '';
    const parts = hostname.split('.');
    if (parts.length >= 3 && parts[0] !== 'www') {
      subdomainId = parts[0];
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
        allow: '/',
        disallow: [
          '/*.js$',
          '/*.css$',
          '/*.json$',
          '/*.xml$',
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
