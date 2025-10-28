'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, Clock, Calendar, ArrowLeft, User } from 'lucide-react';
import { getToolConfigClient, type ToolConfig } from '@/lib/toolConfigs';
import { getArticleBySlug, type Article } from '@/lib/articleContent';
import { COLORS, GRADIENTS } from '@/lib/constants';

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;

  const [toolConfig, setToolConfig] = useState<ToolConfig | null>(null);
  const [article, setArticle] = useState<Article | null>(null);
  const [tocItems, setTocItems] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [readingProgress, setReadingProgress] = useState(0);

  // Update document metadata when article loads
  useEffect(() => {
    if (article && toolConfig) {
      // Update document title
      document.title = article.seoTitle || article.title;

      // Update meta description
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', article.seoDescription || article.excerpt);

      // Update meta keywords
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        document.head.appendChild(metaKeywords);
      }
      if (article.seoKeywords) {
        metaKeywords.setAttribute('content', article.seoKeywords.join(', '));
      }

      // Add Open Graph tags
      const ogTags = [
        { property: 'og:title', content: article.seoTitle || article.title },
        { property: 'og:description', content: article.seoDescription || article.excerpt },
        { property: 'og:type', content: 'article' },
        { property: 'og:url', content: `https://${toolConfig.subdomain}.yappdf.ai/articles/${article.slug}` },
        { property: 'article:published_time', content: article.publishedDate },
        { property: 'article:author', content: article.author },
        { property: 'article:section', content: article.category },
      ];

      ogTags.forEach(({ property, content }) => {
        let tag = document.querySelector(`meta[property="${property}"]`);
        if (!tag) {
          tag = document.createElement('meta');
          tag.setAttribute('property', property);
          document.head.appendChild(tag);
        }
        tag.setAttribute('content', content);
      });

      // Add Twitter Card tags
      const twitterTags = [
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: article.seoTitle || article.title },
        { name: 'twitter:description', content: article.seoDescription || article.excerpt },
      ];

      twitterTags.forEach(({ name, content }) => {
        let tag = document.querySelector(`meta[name="${name}"]`);
        if (!tag) {
          tag = document.createElement('meta');
          tag.setAttribute('name', name);
          document.head.appendChild(tag);
        }
        tag.setAttribute('content', content);
      });

      // Add JSON-LD structured data
      const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        author: {
          '@type': 'Organization',
          name: article.author,
          url: `https://${toolConfig.subdomain}.yappdf.ai`,
        },
        publisher: {
          '@type': 'Organization',
          name: toolConfig.name,
          logo: {
            '@type': 'ImageObject',
            url: `https://${toolConfig.subdomain}.yappdf.ai/icon.png`,
          },
        },
        datePublished: article.publishedDate,
        dateModified: article.publishedDate,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://${toolConfig.subdomain}.yappdf.ai/articles/${article.slug}`,
        },
        articleSection: article.category,
        keywords: article.seoKeywords?.join(', '),
      };

      // Add or update structured data script
      let scriptTag = document.querySelector('script[type="application/ld+json"]');
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.setAttribute('type', 'application/ld+json');
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(structuredData);
    }
  }, [article, toolConfig]);

  // Extract table of contents from article HTML
  useEffect(() => {
    if (article?.content) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(article.content, 'text/html');
      const headings = doc.querySelectorAll('h2, h3');

      const items: TOCItem[] = Array.from(headings).map((heading) => ({
        id: heading.id || heading.textContent?.toLowerCase().replace(/\s+/g, '-') || '',
        text: heading.textContent || '',
        level: parseInt(heading.tagName.substring(1)),
      }));

      setTocItems(items);
    }
  }, [article]);

  // Track reading progress
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrollTop = window.scrollY;
      const progress = (scrollTop / documentHeight) * 100;
      setReadingProgress(Math.min(progress, 100));

      // Update active TOC item based on scroll position
      const headingElements = tocItems.map(item => document.getElementById(item.id)).filter(Boolean);

      for (let i = headingElements.length - 1; i >= 0; i--) {
        const element = headingElements[i];
        if (element && element.getBoundingClientRect().top <= 100) {
          setActiveId(element.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tocItems]);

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
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gray-200 z-50">
        <div
          className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-20 left-10 w-72 h-72 bg-gradient-to-br ${GRADIENTS.orbPurple} rounded-full blur-3xl animate-float`}></div>
        <div className={`absolute top-40 right-10 w-96 h-96 bg-gradient-to-br ${GRADIENTS.orbBlue} rounded-full blur-3xl animate-float-delayed`}></div>
      </div>

      {/* Container with Sidebar Layout */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Article Content */}
        <article className="max-w-3xl">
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
              className="prose prose-lg max-w-none article-body"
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
            <div className="mt-12 text-center lg:text-left">
              <Link
                href="/articles"
                className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:gap-3 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                View All Articles
              </Link>
            </div>
        </article>
      </div>

      {/* Table of Contents - Fixed to Right Side */}
      {tocItems.length > 0 && (
        <aside className="hidden xl:block fixed right-8 top-32 w-64 z-20">
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            {/* Scrollable TOC Section */}
            <div className="p-5 max-h-[calc(100vh-280px)] overflow-y-auto">
              <h2 className="text-sm font-bold mb-3 flex items-center gap-2 pb-2 border-b border-gray-200" style={{ color: COLORS.textPrimary }}>
                <BookOpen className="w-4 h-4 text-purple-600" />
                Contents
              </h2>
              <nav className="space-y-1">
                {tocItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.getElementById(item.id);
                      if (element) {
                        const offset = 80;
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - offset;
                        window.scrollTo({
                          top: offsetPosition,
                          behavior: 'smooth'
                        });
                      }
                    }}
                    className={`block text-xs transition-all hover:text-purple-600 ${
                      activeId === item.id
                        ? 'text-purple-600 font-semibold border-l-2 border-purple-600 pl-2'
                        : 'text-gray-600 hover:border-l-2 hover:border-purple-300 pl-2'
                    } ${item.level === 3 ? 'ml-3' : ''}`}
                    style={{
                      paddingTop: '0.375rem',
                      paddingBottom: '0.375rem',
                    }}
                  >
                    {item.text}
                  </a>
                ))}
              </nav>
            </div>

            {/* Sticky Progress Indicator at Bottom */}
            <div className="p-5 pt-4 border-t border-gray-200 bg-white">
              <div className="flex items-center justify-between text-xs mb-2" style={{ color: COLORS.textSecondary }}>
                <span className="font-medium">Progress</span>
                <span className="font-semibold">{Math.round(readingProgress)}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-150"
                  style={{ width: `${readingProgress}%` }}
                />
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Enhanced styles for article content */}
      <style jsx global>{`
        .article-body h2 {
          font-size: 2rem;
          font-weight: 700;
          margin-top: 3rem;
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 2px solid #e5e7eb;
          color: ${COLORS.textPrimary};
          scroll-margin-top: 100px;
        }

        .article-body h3 {
          font-size: 1.5rem;
          font-weight: 600;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
          color: ${COLORS.textPrimary};
          scroll-margin-top: 100px;
        }

        .article-body p {
          margin-bottom: 1.5rem;
          line-height: 1.8;
          font-size: 1.125rem;
        }

        .article-body ul, .article-body ol {
          margin-bottom: 1.75rem;
          padding-left: 2rem;
          line-height: 1.8;
        }

        .article-body li {
          margin-bottom: 0.75rem;
          font-size: 1.125rem;
        }

        .article-body ul li {
          list-style-type: disc;
        }

        .article-body ol li {
          list-style-type: decimal;
        }

        .article-body strong {
          font-weight: 600;
          color: ${COLORS.textPrimary};
        }

        .article-body code {
          background-color: #f3f4f6;
          padding: 0.25rem 0.5rem;
          border-radius: 0.375rem;
          font-family: 'Monaco', 'Courier New', monospace;
          font-size: 0.9em;
          color: #db2777;
        }

        .article-body table {
          width: 100%;
          border-collapse: collapse;
          margin: 2rem 0;
          background: white;
          border-radius: 0.75rem;
          overflow: hidden;
          box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);
        }

        .article-body thead {
          background: linear-gradient(to right, #7c3aed, #3b82f6);
        }

        .article-body th {
          color: white;
          font-weight: 600;
          text-align: left;
          padding: 1rem;
          font-size: 0.95rem;
        }

        .article-body td {
          padding: 1rem;
          border-bottom: 1px solid #e5e7eb;
        }

        .article-body tbody tr:hover {
          background-color: #f9fafb;
        }

        .article-body tbody tr:last-child td {
          border-bottom: none;
        }

        .article-body a {
          color: #7c3aed;
          text-decoration: underline;
          text-decoration-color: #c4b5fd;
          text-underline-offset: 3px;
          transition: all 0.2s;
        }

        .article-body a:hover {
          color: #6d28d9;
          text-decoration-color: #7c3aed;
        }

        .article-body blockquote {
          border-left: 4px solid #7c3aed;
          padding-left: 1.5rem;
          margin: 2rem 0;
          font-style: italic;
          color: ${COLORS.textSecondary};
        }

        .article-body img {
          border-radius: 0.75rem;
          margin: 2rem 0;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        }

        /* Smooth scrolling for anchor links */
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </main>
  );
}
