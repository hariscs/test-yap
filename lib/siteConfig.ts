/**
 * Site Configuration
 * Central configuration for URLs, subdomains, and SEO settings
 * This file is used at build time to avoid runtime dependencies on headers
 */

export interface SubdomainConfig {
  id: string;
  subdomain: string;
  url: string;
  name: string;
}

/**
 * All subdomain configurations
 * Maps subdomain IDs to their full URLs
 */
export const SUBDOMAIN_CONFIGS: Record<string, SubdomainConfig> = {
  general: {
    id: 'general',
    subdomain: 'www',
    url: 'https://www.yappdf.ai',
    name: 'YapPDF.ai',
  },
  legal: {
    id: 'legal',
    subdomain: 'legal',
    url: 'https://legal.yappdf.ai',
    name: 'Legal.YapPDF.ai',
  },
  medical: {
    id: 'medical',
    subdomain: 'medical',
    url: 'https://medical.yappdf.ai',
    name: 'Medical.YapPDF.ai',
  },
  finance: {
    id: 'finance',
    subdomain: 'finance',
    url: 'https://finance.yappdf.ai',
    name: 'Finance.YapPDF.ai',
  },
  resume: {
    id: 'resume',
    subdomain: 'resume',
    url: 'https://resume.yappdf.ai',
    name: 'Resume.YapPDF.ai',
  },
  property: {
    id: 'property',
    subdomain: 'property',
    url: 'https://property.yappdf.ai',
    name: 'Property.YapPDF.ai',
  },
  insurance: {
    id: 'insurance',
    subdomain: 'insurance',
    url: 'https://insurance.yappdf.ai',
    name: 'Insurance.YapPDF.ai',
  },
  education: {
    id: 'education',
    subdomain: 'education',
    url: 'https://education.yappdf.ai',
    name: 'Education.YapPDF.ai',
  },
  business: {
    id: 'business',
    subdomain: 'business',
    url: 'https://business.yappdf.ai',
    name: 'Business.YapPDF.ai',
  },
  invoice: {
    id: 'invoice',
    subdomain: 'invoice',
    url: 'https://invoice.yappdf.ai',
    name: 'Invoice.YapPDF.ai',
  },
  compliance: {
    id: 'compliance',
    subdomain: 'compliance',
    url: 'https://compliance.yappdf.ai',
    name: 'Compliance.YapPDF.ai',
  },
};

/**
 * Get subdomain config by ID
 */
export function getSubdomainConfig(subdomainId: string): SubdomainConfig {
  return SUBDOMAIN_CONFIGS[subdomainId] || SUBDOMAIN_CONFIGS.general;
}

/**
 * Get canonical URL for a path on a specific subdomain
 */
export function getCanonicalUrl(subdomainId: string, path: string): string {
  const config = getSubdomainConfig(subdomainId);
  // Remove leading slash if path has one
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${config.url}${cleanPath}`;
}

/**
 * Get base URL for a subdomain
 */
export function getBaseUrl(subdomainId: string): string {
  const config = getSubdomainConfig(subdomainId);
  return config.url;
}

/**
 * Parse subdomain from hostname
 * This is a helper for client-side usage
 */
export function parseSubdomainFromHostname(hostname: string): string {
  const parts = hostname.split('.');

  // Check if we have a subdomain (e.g., finance.yappdf.ai has 3+ parts)
  if (parts.length >= 3) {
    const firstPart = parts[0];
    // Ensure it's not 'www' and is a valid subdomain
    if (firstPart && firstPart !== 'www' && SUBDOMAIN_CONFIGS[firstPart]) {
      return firstPart;
    }
  }

  // Default to general
  return 'general';
}

/**
 * Get all subdomain IDs
 */
export function getAllSubdomainIds(): string[] {
  return Object.keys(SUBDOMAIN_CONFIGS);
}
