import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { getToolConfigFromHostname, getCanonicalUrl } from '@/lib/toolConfigs';
import { getArticleBySlug } from '@/lib/articleContent';
import ArticlePageClient from './ArticlePageClient';

export const runtime = 'edge';

// Generate metadata for SEO (server-side)
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const headersList = await headers();
  const hostname =
    headersList.get('x-forwarded-host') ||
    headersList.get('host') ||
    'www.yappdf.ai';

  // Parse subdomain from hostname
  let subdomainId = 'general';
  const parts = hostname.split('.');
  if (parts.length >= 3) {
    const firstPart = parts[0];
    if (firstPart && firstPart !== 'www') {
      subdomainId = firstPart;
    }
  }

  const toolConfig = getToolConfigFromHostname(hostname);
  const article = getArticleBySlug(toolConfig.id, slug);

  if (!article) {
    return {
      title: 'Article Not Found',
      description: 'The article you are looking for does not exist.',
    };
  }

  const canonicalUrl = getCanonicalUrl(subdomainId, `/articles/${slug}`);

  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    keywords: article.seoKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: article.seoTitle || article.title,
      description: article.seoDescription || article.excerpt,
      type: 'article',
      url: canonicalUrl,
      publishedTime: article.publishedDate,
      authors: [article.author],
      section: article.category,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.seoTitle || article.title,
      description: article.seoDescription || article.excerpt,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ArticlePageClient slug={slug} />;
}
