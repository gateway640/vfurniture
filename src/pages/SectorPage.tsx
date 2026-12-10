import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { CATEGORIES, SECTOR_SOLUTIONS } from '../data/categories';
import { PRODUCTS, ProductCategorySlug, ProductItem } from '../data/products';
import { ProductCard } from '../components/common/ProductCard';
import { QuickSpecModal } from '../components/common/QuickSpecModal';

export const SectorPage: React.FC = () => {
  const { sector } = useParams<{ sector: string }>();
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);

  const sol = SECTOR_SOLUTIONS.find((s) => s.slug === sector) || SECTOR_SOLUTIONS[0];
  const cat = CATEGORIES.find((c) => c.slug === sector) || CATEGORIES[0];
  const items = PRODUCTS.filter((p) => p.category === (cat.slug as ProductCategorySlug));

  return (
    <div>
      <section className="bg-[#0E2C68] text-white py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8C57B]">
              Sector Solution
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-2">{sol.title}</h1>
            <p className="text-base text-white/85 mt-3 max-w-2xl leading-relaxed">{sol.summary}</p>
            <ul className="mt-5 space-y-2">
              {sol.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#FF5D55] shrink-0 mt-1" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex gap-3">
              <Link to="/contact" className="px-6 py-3 text-sm font-bold inline-flex items-center gap-2 btn-interio-primary">
                <span>Request Sector BOQ Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={`/category/${cat.slug}`}
                className="px-5 py-3 text-sm font-bold rounded-[20px_3px_3px_3px] bg-white/15 hover:bg-white hover:text-[#0E2C68]"
              >
                Filter Catalog
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={sol.heroImage}
              alt={sol.title}
              className="rounded-2xl shadow-2xl border border-white/20 w-full h-72 object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <h2 className="text-2xl font-bold text-[#2F2B28] mb-6">
            Recommended Models for {sol.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {items.map((p) => (
              <ProductCard key={p.sku} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </div>
      </section>

      <QuickSpecModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
};
