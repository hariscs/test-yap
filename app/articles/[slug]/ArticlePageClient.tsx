'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Script from 'next/script';
import { BookOpen, Clock, Calendar, ArrowLeft, User } from 'lucide-react';
import { getToolConfigClient, type ToolConfig } from '@/lib/toolConfigs';
import { getArticleBySlug, type Article } from '@/lib/articleContent';
import { COLORS, GRADIENTS } from '@/lib/constants';
import { getCanonicalUrl, getBaseUrl } from '@/lib/siteConfig';
import TableOfContents from '@/components/TableOfContents';

interface TOCItem {
  id: string;
  label: string;
}

export default function ArticlePageClient({ slug }: { slug: string }) {
  const router = useRouter();
  const [toolConfig, setToolConfig] = useState<ToolConfig | null>(null);
  const [article, setArticle] = useState<Article | null>(null);
  const [tocItems, setTocItems] = useState<TOCItem[]>([]);
  const [readingProgress, setReadingProgress] = useState(0);

  // Extract table of contents from article sections or HTML
  useEffect(() => {
    if (article?.sections) {
      // Extract from sections array
      const items: TOCItem[] = article.sections
        .filter(section => section.heading)
        .map(section => ({
          id: section.heading!.id,
          label: section.heading!.text,
        }));
      setTocItems(items);
    } else if (article?.content) {
      // Fallback: extract from HTML content
      const parser = new DOMParser();
      const doc = parser.parseFromString(article.content, 'text/html');
      const headings = doc.querySelectorAll('h2');

      const items: TOCItem[] = Array.from(headings).map((heading) => ({
        id: heading.id || heading.textContent?.toLowerCase().replace(/\s+/g, '-') || '',
        label: heading.textContent || '',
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
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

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

  // Generate JSON-LD schema for SEO
  const canonicalUrl = getCanonicalUrl(toolConfig.id, `/articles/${slug}`);
  const baseUrl = getBaseUrl(toolConfig.id);
  const imageUrl = article.featuredImage ? `${baseUrl}${article.featuredImage}` : undefined;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: imageUrl,
    author: {
      '@type': 'Organization',
      name: article.author,
      url: baseUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'YapPDF.ai',
      url: 'https://www.yappdf.ai',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.yappdf.ai/logo.png',
      },
    },
    datePublished: article.publishedDate,
    dateModified: article.publishedDate,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Articles',
        item: `${baseUrl}/articles`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      {/* JSON-LD Schema Markup for SEO */}
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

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
      <div className="relative z-10">
        {/* Article Grid with TOC */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-[1fr_300px] gap-8">
            {/* Main Article Content */}
            <article className="min-w-0">
              {/* Featured Image */}
              {article.featuredImage ? (
                <div className="mb-8 mt-8 px-4 sm:px-0">
                  <img
                    src={article.featuredImage}
                    alt={article.title}
                    className="w-full rounded-lg shadow-lg"
                    style={{ maxWidth: '750px', height: 'auto', aspectRatio: '16 / 9', objectFit: 'cover', margin: '0 auto' }}
                  />
                </div>
              ) : (() => {
                const parser = new DOMParser();
                const doc = parser.parseFromString(article.content, 'text/html');
                const featuredImg = doc.querySelector('img.featured-image');
                if (featuredImg) {
                  return (
                    <div className="mb-8 mt-8 px-4 sm:px-0">
                      <img
                        src={featuredImg.getAttribute('src') || ''}
                        alt={featuredImg.getAttribute('alt') || article.title}
                        className="w-full rounded-lg shadow-lg"
                        style={{ maxWidth: '600px', height: 'auto', aspectRatio: '21 / 9', objectFit: 'cover', margin: '0 auto' }}
                      />
                    </div>
                  );
                }
                return null;
              })()}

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

                {/* Removed excerpt display - seoDescription is used for meta tags only */}
                {/* <p className="text-xl leading-relaxed mb-8" style={{ color: COLORS.textSecondary }}>
                  {article.excerpt}
                </p> */}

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
              {article.sections ? (
                <div className="prose prose-lg max-w-none prose-img:my-0 article-body" style={{ color: COLORS.textSecondary }}>
                  {article.sections.map((section, index) => (
                    <div key={index}>
                      {section.heading && (
                        <h2 id={section.heading.id} className="scroll-mt-24">
                          {section.heading.text}
                        </h2>
                      )}
                      {section.image && (
                        <div style={{ width: '100%', maxWidth: '800px', margin: '2rem auto', display: 'block', clear: 'both', overflow: 'hidden' }}>
                          <img
                            src={section.image}
                            alt={section.imageAlt || section.heading?.text || 'Article image'}
                            style={{
                              aspectRatio: '16 / 9',
                              width: '100%',
                              height: 'auto',
                              display: 'block',
                              borderRadius: '0.75rem',
                              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                              objectFit: 'cover',
                            }}
                          />
                        </div>
                      )}
                      <div dangerouslySetInnerHTML={{ __html: section.content }} />
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  className="prose prose-lg max-w-none prose-img:my-0 article-body"
                  style={{ color: COLORS.textSecondary }}
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />
              )}
            </article>

            {/* Sidebar - Table of Contents */}
            {tocItems.length > 0 && (
              <aside className="hidden lg:block">
                <TableOfContents items={tocItems} />
              </aside>
            )}
          </div>
        </div>

        {/* Article Footer - Outside Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <footer className="mt-8 pt-8 border-t border-gray-200">
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 border border-purple-100">
              <h3 className="text-2xl font-bold mb-4" style={{ color: COLORS.textPrimary }}>
                Ready to analyze your documents?
              </h3>
              <p className="mb-6" style={{ color: COLORS.textSecondary }}>
                Try {toolConfig.name} and get instant AI-powered insights from your PDFs.
              </p>
              <button
                onClick={() => {
                  window.location.href = '/';
                }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:shadow-lg transition-all transform hover:scale-105 cursor-pointer"
              >
                Get Started Free
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </footer>
        </div>
      </div>

      {/* Enhanced styles for article content */}
      <style jsx global>{`
        .article-body h2 {
          font-size: 2rem;
          font-weight: 700;
          margin-top: 3rem;
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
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
          padding-left: 1.5rem;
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
          table-layout: auto;
        }

        .article-body thead {
          background: linear-gradient(to right, #7c3aed, #3b82f6);
        }

        .article-body th {
          color: white;
          font-weight: 600;
          text-align: left;
          padding: 1rem 1.5rem;
          font-size: 0.95rem;
        }

        .article-body th:first-child {
          padding-left: 1rem;
        }

        .article-body td:first-child {

          padding-left: 1rem;
        }

        .article-body td {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid #e5e7eb;
          vertical-align: top;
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

        .article-body .image-container {
          margin: 2rem 0;
          padding: 0;
          clear: both;
          display: block;
          position: relative;
        }

        .article-body .image-container img {
          border-radius: 0.75rem;
          margin: 0 auto;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
          max-width: 800px;
          width: 100%;
          height: auto;
          display: block;
          vertical-align: middle;
        }

        .article-body img {
          border-radius: 0.75rem;
          margin: 0 auto;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
          max-width: 800px;
          width: 100%;
          height: auto;
          display: block;
          aspect-ratio: 16 / 9;
          object-fit: cover;
        }

        /* Hide featured image and section images in article body since they're displayed separately */
        .article-body img.featured-image,
        .article-body img.section-image {
          display: none;
        }

        /* Mobile responsive styles */
        @media (max-width: 768px) {
          .article-body h2 {
            font-size: 1.5rem !important;
          }

          .article-body h3 {
            font-size: 1.25rem !important;
          }

          .article-body p {
            font-size: 1rem !important;
            line-height: 1.6 !important;
          }

          .article-body ul,
          .article-body ol {
            font-size: 1rem !important;
          }

          .article-body li {
            font-size: 1rem !important;
          }

          .article-body img:not(.featured-image):not(.section-image) {
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
            display: block !important;
            margin: 1.5rem auto !important;
            border-radius: 0.5rem !important;
            aspect-ratio: 16 / 9 !important;
            object-fit: cover !important;
            clear: both !important;
            float: none !important;
          }

          .article-body img.featured-image,
          .article-body img.section-image {
            display: none !important;
          }

          .article-body .image-container {
            margin: 1.5rem 0 !important;
            padding: 0 !important;
            width: 100% !important;
            overflow: hidden;
          }

          .article-body .image-container img {
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
            display: block !important;
            margin: 0 !important;
            object-fit: cover;
          }
        }

        /* Smooth scrolling for anchor links */
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      </main>
    </>
  );
}
