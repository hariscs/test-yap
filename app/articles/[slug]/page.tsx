import type { Metadata } from 'next';
import ArticlePageClient from './ArticlePageClient';

export const runtime = 'edge';

// Basic metadata - canonical will be set client-side
export const metadata: Metadata = {
  title: 'Article',
  description: 'Read our article about PDF analysis and document management.',
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ArticlePageClient slug={slug} />;
}
