import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { getAllArticleSlugs, getArticleBySlug } from '@/lib/articleContent';
import { getToolConfigById } from '@/lib/toolConfigs';

export const runtime = 'edge';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headersList = await headers();

  // Try multiple methods to get hostname (important for different deployment platforms and crawlers)
  const hostname =
    headersList.get('x-forwarded-host') ||  // Cloudflare, Vercel, most reverse proxies
    headersList.get('host') ||               // Standard HTTP host header
    'yappdf.ai';                             // Fallback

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

  // Determine the base URL based on current subdomain
  const subdomain = toolConfig.subdomain === 'general' ? 'www' : toolConfig.subdomain;
  const baseUrl = `https://${subdomain}.yappdf.ai`;

  // Core pages for this subdomain
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/how-it-works`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];

  // Get articles for this specific subdomain only
  const articleSlugs = getAllArticleSlugs().filter(
    ({ toolId }) => toolId === toolConfig.id
  );

  // Add articles index page if there are articles
  if (articleSlugs.length > 0) {
    routes.push({
      url: `${baseUrl}/articles`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  }

  // Add individual article pages
  const articleRoutes: MetadataRoute.Sitemap = articleSlugs
    .map(({ toolId, slug }) => {
      const article = getArticleBySlug(toolId, slug);
      if (!article) return null;

      return {
        url: `${baseUrl}/articles/${slug}`,
        lastModified: new Date(article.publishedDate),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      };
    })
    .filter((route): route is NonNullable<typeof route> => route !== null);

  return [...routes, ...articleRoutes];
}
