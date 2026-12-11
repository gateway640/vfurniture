import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbEntry {
  name: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbEntry[];
  theme?: 'light' | 'dark';
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  theme = 'light',
  className = '',
}) => {
  const linkColor =
    theme === 'dark'
      ? 'text-[#D6DCE8] hover:text-white'
      : 'text-[#6E675F] hover:text-[#0E2C68]';
  const currentColor = theme === 'dark' ? 'text-white' : 'text-[#1F1B16]';
  const iconColor = theme === 'dark' ? 'text-[#9BA8C2]' : 'text-[#9E958A]';

  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-xs ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5 list-none p-0 m-0">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.name}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${iconColor}`} aria-hidden="true" />}
              {isLast || !item.path ? (
                <span aria-current="page" className={`font-medium ${currentColor} truncate max-w-[260px]`}>
                  {item.name}
                </span>
              ) : (
                <Link to={item.path} className={`transition-colors whitespace-nowrap ${linkColor}`}>
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
