import { MetadataRoute } from 'next';
import { SITE_CONFIG, TOOL_TYPES } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const tools = Object.values(TOOL_TYPES);

  // Main pages
  const routes: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.url}#tools`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];

  // Add tool pages if they have unique URLs
  const toolRoutes: MetadataRoute.Sitemap = tools.map((tool) => ({
    url: tool.url.startsWith('http') ? tool.url : `${SITE_CONFIG.url}${tool.url}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...routes, ...toolRoutes];
}
