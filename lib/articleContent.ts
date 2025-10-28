/**
 * Article Content Configuration System
 *
 * This file imports articles from separate subdomain-specific files
 * to keep the codebase maintainable and scalable.
 */

// Import articles from separate files
import { generalArticles } from './articles/general';
import { medicalArticles } from './articles/medical';
import { legalArticles } from './articles/legal';
import { financeArticles } from './articles/finance';
import { resumeArticles } from './articles/resume';
import { propertyArticles } from './articles/property';
import { insuranceArticles } from './articles/insurance';
import { educationArticles } from './articles/education';
import { businessArticles } from './articles/business';
import { invoiceArticles } from './articles/invoice';
import { complianceArticles } from './articles/compliance';

// Article type definition
export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedDate: string;
  author: string;
  content: string; // Full HTML content
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
}

export interface ArticleContent {
  articles: Article[];
}

// Main content registry - imports from separate files
export const ARTICLE_CONTENT: Record<string, ArticleContent> = {
  general: {
    articles: generalArticles,
  },
  medical: {
    articles: medicalArticles,
  },
  legal: {
    articles: legalArticles,
  },
  finance: {
    articles: financeArticles,
  },
  resume: {
    articles: resumeArticles,
  },
  property: {
    articles: propertyArticles,
  },
  insurance: {
    articles: insuranceArticles,
  },
  education: {
    articles: educationArticles,
  },
  business: {
    articles: businessArticles,
  },
  invoice: {
    articles: invoiceArticles,
  },
  compliance: {
    articles: complianceArticles,
  },
};

/**
 * Get article content for a specific tool/subdomain
 */
export function getArticleContent(toolId: string): ArticleContent {
  return ARTICLE_CONTENT[toolId] || ARTICLE_CONTENT.general;
}

/**
 * Get a specific article by slug for a tool/subdomain
 */
export function getArticleBySlug(toolId: string, slug: string): Article | null {
  const content = getArticleContent(toolId);
  return content.articles.find(article => article.slug === slug) || null;
}
