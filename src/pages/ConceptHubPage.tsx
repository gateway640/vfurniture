import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown, Layers } from 'lucide-react';
import { CONCEPT_HUB_PAGES, ConceptHubPage as ConceptHubData } from '../data/seoPages';
import { PRODUCTS, ProductItem } from '../data/products';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { RelatedLinksBlock } from '../components/seo/RelatedLinksBlock';
import { ProductCard } from '../components/common/ProductCard';
import { QuickSpecModal } from '../components/common/QuickSpecModal';
import {
  buildCanonicalUrl,
  formatSeoDescription,
  formatSeoTitle,
} from '../lib/seo/config';
import {
  buildBreadcrumbSchema,
  buildCollectionSchema,
  buildFaqSchema,
} from '../lib/seo/schemas';

export const ConceptHubPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);

  const hub: ConceptHubData = useMemo(() => {
    return (
      CONCEPT_HUB_PAGES.find((item) => item.slug === slug) || CONCEPT_HUB_PAGES[0]
    );
  }, [slug]);

  const featuredProducts = useMemo(
    () =>
      hub.featuredSlugs
        .map((s) => PRODUCTS.find((p) => p.slug === s))
        .filter((p): p is ProductItem => Boolean(p)),
    [hub]
  );

  const title = formatSeoTitle(hub.seoTitle);
  const description = formatSeoDescription(hub.seoDescription);
  const canonical = buildCanonicalUrl(hub.path);

  const schemas = useMemo(
    () => [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Catalog', path: '/products' },
        { name: hub.h1, path: hub.path },
      ]),
      buildCollectionSchema(hub.h1, description, hub.path, featuredProducts),
      buildFaqSchema(hub.faqs),
    ],
    [hub, description, featuredProducts]
  );

  return (
    <div className="bg-[#F7F4EE] min-h-screen">
      <SeoHead
        title={title}
        description={description}
        canonical={canonical}
        ogType="website"
        ogImage={hub.heroImage}
        schemas={schemas}
      />

      <section className="bg-white border-b border-[rgba(31,27,22,0.09)]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-10 sm:py-12">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'All Products', path: '/products' },
              { name: hub.groupLabel },
            ]}
            className="mb-4"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-[#0E2C68]">
                <Layers className="w-3.5 h-3.5" />
                <span>{hub.groupLabel} · Venkatadri Engineering</span>
              </p>
              <h1 className="text-3xl sm:text-4xl font-medium text-[#1F1B16] tracking-[-0.02em] leading-[1.15] mt-2">
                {hub.h1}
              </h1>
              <p className="text-base text-[#5E554A] leading-relaxed mt-4">
                {hub.lead}
              </p>
              <p className="text-sm text-[#5E554A] leading-relaxed mt-3 bg-[#F7F4EE] border border-[rgba(31,27,22,0.08)] rounded-[10px] p-4">
                {hub.engineeringSummary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {hub.relatedCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    className="btn-secondary h-10 px-4 text-xs"
                  >
                    <span>{cat.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#F7F4EE] border border-[rgba(31,27,22,0.09)] rounded-[14px] overflow-hidden aspect-[4/3]">
                <img
                  src={hub.heroImage}
                  alt={hub.h1}
                  width={800}
                  height={600}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Spec Matrix */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 py-10">
        <h2 className="text-xl sm:text-2xl font-medium text-[#1F1B16] tracking-tight mb-5">
          Standard Engineering Matrix
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hub.specMatrix.map((row) => (
            <div
              key={row.label}
              className="bg-white border border-[rgba(31,27,22,0.09)] rounded-[12px] p-4"
            >
              <p className="text-xs font-mono uppercase tracking-wider text-[#7B7266]">
                {row.label}
              </p>
              <p className="text-sm font-medium text-[#1F1B16] mt-1.5 leading-snug">
                {row.spec}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Hub Product Showcase */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <h2 className="text-2xl font-medium text-[#1F1B16] tracking-tight">
            Recommended Models in This Collection
          </h2>
          <Link
            to="/contact"
            className="text-sm font-medium text-[#0E2C68] hover:underline inline-flex items-center gap-1"
          >
            <span>Request Custom CAD Dimensions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </section>

      {/* Hub FAQ */}
      <section className="bg-white border-t border-[rgba(31,27,22,0.09)] py-10">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-medium text-[#1F1B16] tracking-tight mb-5">
            Procurement FAQs
          </h2>
          <div className="space-y-3 max-w-4xl">
            {hub.faqs.map((faq) => (
              <details
                key={faq.q}
                open
                className="group bg-[#F7F4EE] border border-[rgba(31,27,22,0.09)] rounded-[12px] p-5"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-medium text-sm sm:text-base text-[#1F1B16]">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-[#7B7266] shrink-0 group-open:rotate-180 transition-transform" />
                </summary>
                <p className="text-sm text-[#5E554A] leading-relaxed mt-3 pt-3 border-t border-[rgba(31,27,22,0.07)]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <RelatedLinksBlock excludePath={hub.path} />

      <QuickSpecModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
