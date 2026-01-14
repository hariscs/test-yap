import type { Metadata } from 'next';
import ArticlePageClient from './ArticlePageClient';
import { getAllArticleSlugs, ARTICLE_CONTENT, getToolIdBySlug } from '@/lib/articleContent';
import { getCanonicalUrl, getBaseUrl } from '@/lib/siteConfig';

// Generate static params for all articles across all subdomains
export async function generateStaticParams() {
  const allArticles = getAllArticleSlugs();
  return allArticles.map(({ slug }) => ({
    slug,
  }));
}

// Generate static metadata - searches across all subdomains for the article
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;

  // Search across all subdomains for this slug to find the article
  let article = null;
  let toolId = null;

  for (const [tid, content] of Object.entries(ARTICLE_CONTENT)) {
    const foundArticle = content.articles.find(a => a.slug === slug);
    if (foundArticle) {
      article = foundArticle;
      toolId = tid;
      break;
    }
  }

  if (!article || !toolId) {
    return {
      title: 'Article Not Found',
      description: 'The requested article could not be found.',
    };
  }

  // Generate canonical URL using the article's subdomain
  const canonicalUrl = getCanonicalUrl(toolId, `/articles/${slug}`);
  const baseUrl = getBaseUrl(toolId);
  const imageUrl = article.featuredImage ? `${baseUrl}${article.featuredImage}` : undefined;

  // Use seoTitle and seoDescription from the article
  return {
    title: article.seoTitle,
    description: article.seoDescription,
    keywords: article.seoKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: article.seoTitle,
      description: article.seoDescription,
      type: 'article',
      publishedTime: article.publishedDate,
      authors: [article.author],
      images: imageUrl ? [imageUrl] : [],
      url: canonicalUrl,
      siteName: 'YapPDF.ai',
    },
    twitter: {
      card: 'summary_large_image',
      title: article.seoTitle,
      description: article.seoDescription,
      images: imageUrl ? [imageUrl] : [],
      creator: '@YapPDF',
      site: '@YapPDF',
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ArticlePageClient slug={slug} />;
}
