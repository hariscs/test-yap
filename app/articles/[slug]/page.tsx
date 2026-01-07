import type { Metadata } from 'next';
import ArticlePageClient from './ArticlePageClient';
import { getAllArticleSlugs, ARTICLE_CONTENT } from '@/lib/articleContent';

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
  for (const content of Object.values(ARTICLE_CONTENT)) {
    const foundArticle = content.articles.find(a => a.slug === slug);
    if (foundArticle) {
      article = foundArticle;
      break;
    }
  }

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
