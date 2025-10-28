import { MetadataRoute } from 'next';
import { SITE_CONFIG, TOOL_TYPES } from '@/lib/constants';
import { getAllArticleSlugs, getArticleBySlug } from '@/lib/articleContent';
import { getAllToolConfigs } from '@/lib/toolConfigs';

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

  // Add article pages for all subdomains
  const allToolConfigs = getAllToolConfigs();
  const articleSlugs = getAllArticleSlugs();

  const articleRoutes: MetadataRoute.Sitemap = articleSlugs.map(({ toolId, slug }) => {
    const article = getArticleBySlug(toolId, slug);
    const toolConfig = allToolConfigs.find(config => config.id === toolId);

    if (!article || !toolConfig) return null;

    const subdomain = toolConfig.subdomain === 'general' ? 'www' : toolConfig.subdomain;
    const baseUrl = `https://${subdomain}.yappdf.ai`;

    return {
      url: `${baseUrl}/articles/${slug}`,
      lastModified: new Date(article.publishedDate),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    };
  }).filter((route): route is NonNullable<typeof route> => route !== null);

  // Add articles index pages for each subdomain
  const articleIndexRoutes: MetadataRoute.Sitemap = allToolConfigs
    .filter(config => {
      const content = getAllArticleSlugs().filter(item => item.toolId === config.id);
      return content.length > 0;
    })
    .map(config => {
      const subdomain = config.subdomain === 'general' ? 'www' : config.subdomain;
      const baseUrl = `https://${subdomain}.yappdf.ai`;

      return {
        url: `${baseUrl}/articles`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      };
    });

  return [...routes, ...toolRoutes, ...articleIndexRoutes, ...articleRoutes];
}
