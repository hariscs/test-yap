import Link from 'next/link';
import { COLORS } from '@/lib/constants';

interface ToolCardProps {
  name: string;
  description: string;
  url: string;
}

export default function ToolCard({ name, description, url }: ToolCardProps) {
  return (
    <div
      className="card group cursor-pointer"
      style={{
        backgroundColor: COLORS.white,
        borderColor: COLORS.border,
      }}
    >
      <h3
        className="text-xl font-semibold mb-2"
        style={{ color: COLORS.secondary }}
      >
        {name}
      </h3>
      <p
        className="text-sm mb-4"
        style={{ color: COLORS.textSecondary }}
      >
        {description}
      </p>
      <Link
        href={url}
        className="inline-block px-4 py-2 rounded-lg font-medium text-sm transition-all"
        style={{
          backgroundColor: COLORS.primary,
          color: COLORS.white,
        }}
      >
        Open Tool
      </Link>
    </div>
  );
}
