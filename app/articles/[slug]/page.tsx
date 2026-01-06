import type { Metadata } from 'next';
import { headers } from 'next/headers';
import ArticlePageClient from './ArticlePageClient';
import { getArticleBySlug } from '@/lib/articleContent';
import { getToolConfigFromHostname } from '@/lib/toolConfigs';

export const runtime = 'edge';

// Generate dynamic metadata for each article
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const headersList = await headers();
  const hostname = headersList.get('host') || 'yappdf.ai';

  // Get the tool config based on hostname
  const toolConfig = getToolConfigFromHostname(hostname);

  // Get the article
  const article = getArticleBySlug(toolConfig.id, slug);

  if (!article) {
    return {
      title: 'Article Not Found',
      description: 'The requested article could not be found.',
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
