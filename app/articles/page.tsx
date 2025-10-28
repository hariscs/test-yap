'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getToolConfigClient, type ToolConfig } from '@/lib/toolConfigs';
import { getArticleContent, type Article } from '@/lib/articleContent';
import { COLORS, GRADIENTS } from '@/lib/constants';

export default function ArticlesPage() {
  const [toolConfig, setToolConfig] = useState<ToolConfig | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    const config = getToolConfigClient();
    setToolConfig(config);

    // Get articles for this subdomain
    const articleContent = getArticleContent(config.id);

    // Sort by published date (newest first)
    const sortedArticles = [...articleContent.articles].sort((a, b) =>
      new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
    );

    setArticles(sortedArticles);
  }, []);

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

  return (
    <main
      className="min-h-screen pt-16 relative overflow-hidden"
      style={{ backgroundColor: COLORS.background }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-20 left-10 w-72 h-72 bg-gradient-to-br ${GRADIENTS.orbPurple} rounded-full blur-3xl animate-float`}></div>
        <div className={`absolute top-40 right-10 w-96 h-96 bg-gradient-to-br ${GRADIENTS.orbBlue} rounded-full blur-3xl animate-float-delayed`}></div>
        <div className={`absolute bottom-20 left-1/2 w-80 h-80 bg-gradient-to-br ${GRADIENTS.orbIndigo} rounded-full blur-3xl animate-float-slow`}></div>
      </div>

      {/* Header Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium mb-8 hover:text-purple-600 transition-colors"
            style={{ color: COLORS.textSecondary }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>

          {/* Page Title */}
          <div className="text-center mb-12">
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-4 leading-tight">
              <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {toolConfig.name} Articles
              </span>
            </h1>
            <p className="font-inter text-lg sm:text-xl max-w-3xl mx-auto" style={{ color: COLORS.textSecondary }}>
              Expert insights, guides, and tips for {toolConfig.name.toLowerCase()} topics
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {articles.length === 0 ? (
            <div className="text-center py-16">
              <div className="mb-6">
                <svg className="w-24 h-24 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h2 className="font-display font-bold text-2xl mb-3" style={{ color: COLORS.textPrimary }}>
                Articles Coming Soon
              </h2>
              <p className="font-inter text-lg" style={{ color: COLORS.textSecondary }}>
                We're working on creating valuable content for you. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <Link
                  key={article.id}
                  href={`/articles/${article.slug}`}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-purple-200 hover:-translate-y-2"
                >
                  {/* Category Badge */}
                  <div className="p-6 pb-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 mb-4">
                      <span className="text-xs font-semibold text-purple-700">
                        {article.category}
                      </span>
                    </div>

                    {/* Article Title */}
                    <h2 className="font-display font-bold text-xl mb-3 group-hover:text-purple-600 transition-colors line-clamp-2" style={{ color: COLORS.textPrimary }}>
                      {article.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="font-inter text-sm mb-4 line-clamp-3" style={{ color: COLORS.textSecondary }}>
                      {article.excerpt}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center justify-between text-xs font-medium" style={{ color: COLORS.textSecondary }}>
                      <span>{article.readTime}</span>
                      <span>{new Date(article.publishedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                  </div>

                  {/* Read More Link */}
                  <div className="px-6 pb-6">
                    <div className="inline-flex items-center gap-2 text-purple-600 font-semibold text-sm group-hover:gap-3 transition-all">
                      Read Article
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
