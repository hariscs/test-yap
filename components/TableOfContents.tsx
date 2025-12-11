'use client';

import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';

interface TOCItem {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: TOCItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const headingElements = items.map(item => document.getElementById(item.id)).filter(Boolean);

      for (let i = headingElements.length - 1; i >= 0; i--) {
        const element = headingElements[i];
        if (element && element.getBoundingClientRect().top <= 100) {
          setActiveId(element.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [items]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="sticky top-24">
      <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border-2 border-purple-200">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-sm font-bold flex items-center gap-2 text-gray-900">
            <BookOpen className="w-4 h-4 text-purple-600" />
            Table of Contents
          </h2>
        </div>

        {/* TOC Links */}
        <div className="p-4 max-h-[calc(100vh-12rem)] overflow-y-auto scrollbar-hide">
          <nav>
            <ul className="space-y-1">
              {items.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left text-sm transition-all cursor-pointer rounded-md px-2 py-1.5 ${
                      activeId === item.id
                        ? 'text-purple-700 font-semibold bg-purple-100'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Hide scrollbar styles */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
