import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { CATEGORIES, SECTOR_SOLUTIONS } from '../data/categories';
import { PRODUCTS, ProductCategorySlug, ProductItem } from '../data/products';
import { ProductCard } from '../components/common/ProductCard';
import { QuickSpecModal } from '../components/common/QuickSpecModal';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { RelatedLinksBlock } from '../components/seo/RelatedLinksBlock';
import { getStaticPageMeta } from '../lib/seo/metadata';
import { buildBreadcrumbSchema, buildCollectionSchema } from '../lib/seo/schemas';

export const SectorPage: React.FC = () => {
  const { sector } = useParams<{ sector: string }>();
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);

  const sol = SECTOR_SOLUTIONS.find((s) => s.slug === sector) || SECTOR_SOLUTIONS[0];
  const cat = CATEGORIES.find((c) => c.slug === sector) || CATEGORIES[0];
  const items = PRODUCTS.filter((p) => p.category === (cat.slug as ProductCategorySlug));

  const path = `/solutions/${sol.slug}`;
  const meta = getStaticPageMeta(
    path,
    `${sol.title} Furniture — Visakhapatnam`,
    sol.summary,
    sol.heroImage
  );
  const schemas = useMemo(
    () => [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'For Businesses', path: '/business' },
        { name: sol.title, path },
      ]),
      buildCollectionSchema(sol.title, sol.summary, path, items),
    ],
    [sol, path, items]
  );

  return (
    <div>
      <SeoHead
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
        ogType={meta.ogType}
        ogImage={meta.ogImage}
        schemas={schemas}
      />
      <section className="bg-[#1E222B] text-white py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <Breadcrumbs
              theme="dark"
              items={[
                { name: 'Home', path: '/' },
                { name: 'Solutions', path: '/business' },
                { name: sol.title },
              ]}
              className="mb-3"
            />
            <p className="text-sm font-medium text-[#E5C17B]">Sector solution</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium mt-2 tracking-[-0.02em] leading-tight">
              {sol.title}
            </h1>
            <p className="text-base text-white/80 mt-3 max-w-2xl leading-relaxed">{sol.summary}</p>
            <ul className="mt-5 space-y-2">
              {sol.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-white/90">
                  <Check className="w-4 h-4 text-[#E5C17B] shrink-0 mt-1" strokeWidth={1.5} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/contact" className="h-11 px-6 text-sm btn-primary border border-[#E5C17B]/65">
                <span>Request sector BOQ</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              </Link>
              <Link to={`/category/${cat.slug}`} className="h-11 px-5 text-sm btn-ghost-dark">
                Filter catalog
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={sol.heroImage}
              alt={`${sol.title} — ${sol.subtitle}`}
              width={640}
              height={420}
              loading="eager"
              fetchPriority="high"
              className="rounded-[2px] border border-white/15 w-full h-72 object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F6F4EF]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <h2 className="text-2xl font-medium text-[#1E222B] mb-6">
            Recommended models for {sol.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {items.map((p) => (
              <ProductCard key={p.sku} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </div>
      </section>

      <RelatedLinksBlock excludePath={path} />

      <QuickSpecModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
};
