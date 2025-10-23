import Link from 'next/link';
import { Scale, FileSearch, GraduationCap, UserCheck, Receipt, ShieldCheck, FileEdit, FileText, Search, GitCompare } from 'lucide-react';
import { COLORS } from '@/lib/constants';

interface ToolCardProps {
  name: string;
  description: string;
  url: string;
}

// Map tool names to specific icons
const getToolIcon = (name: string) => {
  const iconMap: Record<string, any> = {
    'Legal Document Analyzer': Scale,
    'Policy Explainer': FileSearch,
    'Academic Paper Simplifier': GraduationCap,
    'Resume Reviewer': UserCheck,
    'Invoice Data Extractor': Receipt,
    'Privacy Data Detector': ShieldCheck,
    'Text Rewriter': FileEdit,
    'Document Summarizer': FileText,
    'Clause Finder': Search,
    'Document Comparator': GitCompare,
  };

  return iconMap[name] || FileText;
};

export default function ToolCard({ name, description, url }: ToolCardProps) {
  const IconComponent = getToolIcon(name);

  return (
    <Link href={url}>
      <div
        className="group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border backdrop-blur-sm cursor-pointer bg-white"
        style={{
          borderColor: COLORS.border,
        }}
      >
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Content */}
        <div className="relative z-10">
          {/* Icon */}
          <div className="w-12 h-12 rounded-xl bg-gray-100 group-hover:bg-gradient-to-br group-hover:from-gray-800 group-hover:to-gray-900 flex items-center justify-center mb-4 transition-all duration-300">
            <IconComponent className="w-6 h-6 text-gray-600 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
          </div>

          <h3
            className="text-xl font-display font-bold mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-600 group-hover:bg-clip-text transition-all duration-300"
            style={{ color: COLORS.secondary }}
          >
            {name}
          </h3>
          <p
            className="text-sm mb-4 leading-relaxed font-inter"
            style={{ color: COLORS.textSecondary }}
          >
            {description}
          </p>

          <div className="flex items-center text-sm font-display font-semibold group-hover:gap-2 transition-all" style={{ color: COLORS.primary }}>
            <span>Try it now</span>
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
