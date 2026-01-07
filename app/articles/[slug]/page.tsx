import type { Metadata } from 'next';
import { headers } from 'next/headers';
import ArticlePageClient from './ArticlePageClient';
import { getArticleBySlug, getAllArticleSlugs, ARTICLE_CONTENT } from '@/lib/articleContent';
import { getToolConfigFromHostname } from '@/lib/toolConfigs';

// Generate static params for all articles across all subdomains
export async function generateStaticParams() {
  const allArticles = getAllArticleSlugs();
  return allArticles.map(({ slug }) => ({
    slug,
  }));
}

// Generate dynamic metadata for each article based on subdomain
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const headersList = await headers();

  // Try multiple methods to get hostname (important for different deployment platforms and crawlers)
  const hostname =
    headersList.get('x-forwarded-host') ||  // Cloudflare, Vercel, most reverse proxies
    headersList.get('host') ||               // Standard HTTP host header
    'www.yappdf.ai';                         // Fallback

  // Get the tool config based on hostname
  const toolConfig = getToolConfigFromHostname(hostname);

  // Get the article from the correct subdomain
  const article = getArticleBySlug(toolConfig.id, slug);

  // If not found in the detected subdomain, try to find it in any subdomain
  if (!article) {
    // Search across all subdomains for this slug
    let foundArticle = null;
    for (const content of Object.values(ARTICLE_CONTENT)) {
      const art = content.articles.find(a => a.slug === slug);
      if (art) {
        foundArticle = art;
        break;
      }
    }

    if (!foundArticle) {
      return {
        title: 'Article Not Found',
        description: 'The requested article could not be found.',
      };
    }

    // Use the found article
    return {
      title: foundArticle.seoTitle,
      description: foundArticle.seoDescription,
      keywords: foundArticle.seoKeywords,
      openGraph: {
        title: foundArticle.seoTitle,
        description: foundArticle.seoDescription,
        type: 'article',
        publishedTime: foundArticle.publishedDate,
        authors: [foundArticle.author],
        images: foundArticle.featuredImage ? [foundArticle.featuredImage] : [],
      },
      twitter: {
        card: 'summary_large_image',
        title: foundArticle.seoTitle,
        description: foundArticle.seoDescription,
        images: foundArticle.featuredImage ? [foundArticle.featuredImage] : [],
      },
    };
  }

  // Use seoTitle and seoDescription from the article
  return {
    title: article.seoTitle,
    description: article.seoDescription,
    keywords: article.seoKeywords,
    openGraph: {
      title: article.seoTitle,
      description: article.seoDescription,
      type: 'article',
      publishedTime: article.publishedDate,
      authors: [article.author],
      images: article.featuredImage ? [article.featuredImage] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.seoTitle,
      description: article.seoDescription,
      images: article.featuredImage ? [article.featuredImage] : [],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ArticlePageClient slug={slug} />;
}
