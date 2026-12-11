import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS, ProductCategorySlug, ProductItem } from '../../data/products';

interface TabbedCatalogExplorerProps {
  onQuickView: (product: ProductItem) => void;
}

const FEATURED_TABS: { slug: ProductCategorySlug; label: string }[] = [
  { slug: 'office', label: 'Workstations & Almirahs' },
  { slug: 'educational', label: 'Classroom Benches' },
  { slug: 'seating', label: 'Ergonomic Chairs' },
  { slug: 'industrial', label: 'Racks & Lockers' },
  { slug: 'hospital-pharma', label: 'Hospital & SS 316' },
];

export const TabbedCatalogExplorer: React.FC<TabbedCatalogExplorerProps> = ({ onQuickView }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeTab = FEATURED_TABS[activeIdx].slug;
  const activeCategory = CATEGORIES.find((c) => c.slug === activeTab)!;
  const filteredProducts = PRODUCTS.filter((p) => p.category === activeTab).slice(0, 4);

  return (
    <section className="py-14 lg:py-16 bg-[#F6F2EC]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="text-[28px] sm:text-[34px] font-medium text-[#4A4541] tracking-[-0.015em]">
            Curated for you
          </h2>
          <Link
            to={`/category/${activeTab}`}
            className="text-[14px] font-medium text-[#4A4541] hover:text-[#FF5D55] border-b border-[#4A4541] hover:border-[#FF5D55] pb-0.5 whitespace-nowrap"
          >
            View all {activeCategory.shortName}
          </Link>
        </div>

        {/* Interio Partitioned Tab Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 border border-[#C9C1B7] divide-y sm:divide-y-0 sm:divide-x divide-[#C9C1B7] mb-8 max-w-4xl">
          {FEATURED_TABS.map((tab, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={tab.slug}
                onClick={() => setActiveIdx(idx)}
                className={`py-3.5 px-4 text-center text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#4A4541] font-semibold'
                    : 'bg-[#F6F2EC] text-[#78716A] hover:text-[#4A4541]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 4-Up Clean Cards with Interio Short Coral Underline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((prod) => (
            <div key={prod.sku} className="group flex flex-col">
              <Link to={`/product/${prod.slug}`} className="block aspect-[16/10] bg-white overflow-hidden">
                <img
                  src={prod.image}
                  alt={`${prod.sku} ${prod.name} — ${prod.materialGrade}`}
                  width={360}
                  height={225}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain p-3 group-hover:scale-[1.03] transition-transform duration-300"
                />
              </Link>
              <div className="pt-3 flex-1 flex flex-col justify-between">
                <div>
                  <Link
                    to={`/product/${prod.slug}`}
                    className="text-[15px] font-medium text-[#4A4541] group-hover:text-[#FF5D55] transition-colors line-clamp-1"
                  >
                    {prod.name}
                  </Link>
                  <span className="block w-7 h-[2px] bg-[#FF5D55] mt-1 mb-2" />
                  <p className="text-xs text-[#78716A] line-clamp-2 leading-relaxed">
                    {prod.sku} · {prod.gaugeSummary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onQuickView(prod)}
                  className="mt-2.5 self-start text-[12px] font-medium text-[#4A4541] hover:text-[#FF5D55] underline underline-offset-4 cursor-pointer"
                >
                  Quick specs
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Progress Track */}
        <div className="mt-10 max-w-3xl mx-auto h-[2px] bg-[#DFD8CE] overflow-hidden">
          <div
            className="h-full bg-[#FF5D55] transition-all duration-300"
            style={{
              width: `${100 / FEATURED_TABS.length}%`,
              marginLeft: `${(activeIdx * 100) / FEATURED_TABS.length}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
};
