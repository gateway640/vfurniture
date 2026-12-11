import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';

export const QuickCategoryStrip: React.FC = () => {
  return (
    <section className="py-8 bg-[#F7F4EE] border-b border-[rgba(31,27,22,0.09)]">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="group bg-white rounded-[12px] p-3 border border-[rgba(31,27,22,0.09)] hover:border-[#0E2C68] transition-colors flex flex-col items-center text-center"
            >
              <div className="w-full aspect-[4/3] rounded-[6px] overflow-hidden bg-white flex items-center justify-center p-1.5">
                <img
                  src={cat.heroImage}
                  alt={`${cat.name} (${cat.skuPrefix}) manufactured in Visakhapatnam`}
                  width={240}
                  height={180}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <span className="mt-2 text-[13px] font-medium text-[#1F1B16] group-hover:text-[#0E2C68] line-clamp-1">
                {cat.shortName}
              </span>
              <span className="font-mono text-[11px] text-[#7B7266] mt-0.5">
                {cat.skuPrefix}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
