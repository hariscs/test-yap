import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { getToolConfigFromHostname } from '@/lib/toolConfigs';

export const runtime = 'edge';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const headersList = await headers();
  const hostname = headersList.get('host') || 'www.yappdf.ai';
  const toolConfig = getToolConfigFromHostname(hostname);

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
