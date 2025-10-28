'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, Clock, Calendar, ArrowLeft, User } from 'lucide-react';
import { getToolConfigClient, type ToolConfig } from '@/lib/toolConfigs';
import { getArticleBySlug, type Article } from '@/lib/articleContent';
import { COLORS, GRADIENTS } from '@/lib/constants';

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;

  const [toolConfig, setToolConfig] = useState<ToolConfig | null>(null);
  const [article, setArticle] = useState<Article | null>(null);

  useEffect(() => {
    const config = getToolConfigClient();
    setToolConfig(config);

    // Get the specific article
    const foundArticle = getArticleBySlug(config.id, slug);
    setArticle(foundArticle);
  }, [slug]);

  if (!toolConfig) {
    return (
      <div className="flex items-center justify-center h-screen" style={{ backgroundColor: COLORS.background }}>
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent mb-4"></div>
          <p className="text-lg font-display text-gray-700">Loading...</p>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <main
        className="min-h-screen pt-16 relative overflow-hidden"
        style={{ backgroundColor: COLORS.background }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4" style={{ color: COLORS.textPrimary }}>
              Article Not Found
            </h1>
            <p className="text-lg mb-8" style={{ color: COLORS.textSecondary }}>
              The article you're looking for doesn't exist.
            </p>
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:shadow-lg transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Articles
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen pt-16 relative overflow-hidden"
      style={{ backgroundColor: COLORS.background }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-20 left-10 w-72 h-72 bg-gradient-to-br ${GRADIENTS.orbPurple} rounded-full blur-3xl animate-float`}></div>
        <div className={`absolute top-40 right-10 w-96 h-96 bg-gradient-to-br ${GRADIENTS.orbBlue} rounded-full blur-3xl animate-float-delayed`}></div>
      </div>

      {/* Article Content */}
      <article className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Breadcrumb */}
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-sm font-medium mb-8 hover:text-purple-600 transition-colors"
          style={{ color: COLORS.textSecondary }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Articles
        </Link>

        {/* Category Badge */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200">
            <BookOpen className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-semibold text-purple-700">{article.category}</span>
          </span>
        </div>

        {/* Article Header */}
        <header className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight" style={{ color: COLORS.textPrimary }}>
            {article.title}
          </h1>

          <p className="text-xl leading-relaxed mb-8" style={{ color: COLORS.textSecondary }}>
            {article.excerpt}
          </p>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-6 text-sm font-medium" style={{ color: COLORS.textSecondary }}>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{article.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(article.publishedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{article.readTime}</span>
            </div>
          </div>
        </header>

        {/* Article Content */}
        <div
          className="prose prose-lg max-w-none"
          style={{
            color: COLORS.textSecondary,
          }}
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* Article Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200">
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 border border-purple-100">
            <h3 className="text-2xl font-bold mb-4" style={{ color: COLORS.textPrimary }}>
              Ready to analyze your documents?
            </h3>
            <p className="mb-6" style={{ color: COLORS.textSecondary }}>
              Try {toolConfig.name} and get instant AI-powered insights from your PDFs.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:shadow-lg transition-all transform hover:scale-105"
            >
              Get Started Free
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </footer>

        {/* Back to Articles */}
        <div className="mt-12 text-center">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:gap-3 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            View All Articles
          </Link>
        </div>
      </article>

      {/* Add custom styles for article content */}
      <style jsx global>{`
        .article-content h2 {
          font-size: 1.875rem;
          font-weight: 700;
          margin-top: 2.5rem;
          margin-bottom: 1.5rem;
          color: ${COLORS.textPrimary};
        }

        .article-content h3 {
          font-size: 1.5rem;
          font-weight: 600;
          margin-top: 2rem;
          margin-bottom: 1rem;
          color: ${COLORS.textPrimary};
        }

        .article-content p {
          margin-bottom: 1.25rem;
          line-height: 1.75;
        }

        .article-content ul, .article-content ol {
          margin-bottom: 1.5rem;
          padding-left: 1.5rem;
        }

        .article-content li {
          margin-bottom: 0.5rem;
          line-height: 1.75;
        }

        .article-content ul li {
          list-style-type: disc;
        }

        .article-content ol li {
          list-style-type: decimal;
        }

        .article-content strong {
          font-weight: 600;
          color: ${COLORS.textPrimary};
        }

        .article-content code {
          background-color: #f3f4f6;
          padding: 0.125rem 0.375rem;
          border-radius: 0.25rem;
          font-family: monospace;
          font-size: 0.875em;
        }

        .article-content table {
          width: 100%;
          border-collapse: collapse;
          margin: 1.5rem 0;
        }

        .article-content th {
          background-color: #f3f4f6;
          font-weight: 600;
          text-align: left;
        }

        .article-content th, .article-content td {
          padding: 0.75rem;
          border: 1px solid #e5e7eb;
        }

        .article-content a {
          color: #7c3aed;
          text-decoration: underline;
        }

        .article-content a:hover {
          color: #6d28d9;
        }
      `}</style>
    </main>
  );
}
