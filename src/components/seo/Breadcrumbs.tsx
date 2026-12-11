import React from 'react';
import { Link } from 'react-router-dom';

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
      ? 'text-white/75 hover:text-white'
      : 'text-[#78716A] hover:text-[#FF5D55]';
  const currentColor = theme === 'dark' ? 'text-white' : 'text-[#4A4541]';
  const sepColor = theme === 'dark' ? 'text-white/45' : 'text-[#B5ADA3]';

  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-xs ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5 list-none p-0 m-0">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.name}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <span className={sepColor} aria-hidden="true">/</span>}
              {isLast || !item.path ? (
                <span aria-current="page" className={`font-medium ${currentColor} truncate max-w-[280px]`}>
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
