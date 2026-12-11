import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, ChevronDown, Clock } from 'lucide-react';
import { BUYING_GUIDES, BuyingGuideArticle } from '../data/seoPages';
import { PRODUCTS, ProductItem } from '../data/products';
import { CATEGORIES } from '../data/categories';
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
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '../lib/seo/schemas';

export const GuideDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);

  const guide: BuyingGuideArticle = useMemo(() => {
    return BUYING_GUIDES.find((g) => g.slug === slug) || BUYING_GUIDES[0];
  }, [slug]);

  const recommendedProducts = useMemo(
    () =>
      guide.recommendedSlugs
        .map((s) => PRODUCTS.find((p) => p.slug === s))
        .filter((p): p is ProductItem => Boolean(p)),
    [guide]
  );

  const relatedCategories = useMemo(
    () => CATEGORIES.filter((c) => guide.relatedCategorySlugs.includes(c.slug)),
    [guide]
  );

  const title = formatSeoTitle(guide.seoTitle);
  const description = formatSeoDescription(guide.seoDescription);
  const canonical = buildCanonicalUrl(guide.path);

  const schemas = useMemo(
    () => [
      buildArticleSchema({
        title: guide.h1,
        description,
        slug: guide.slug,
        publishedAt: guide.publishedAt,
        image: guide.heroImage,
      }),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Buying Guides', path: '/guides' },
        { name: guide.seoTitle, path: guide.path },
      ]),
      buildFaqSchema(guide.faqs),
    ],
    [guide, description]
  );

  return (
    <div className="bg-[#F7F4EE] min-h-screen">
      <SeoHead
        title={title}
        description={description}
        canonical={canonical}
        ogType="article"
        ogImage={guide.heroImage}
        schemas={schemas}
      />

      {/* Article Header */}
      <article>
        <header className="bg-white border-b border-[rgba(31,27,22,0.09)]">
          <div className="max-w-[1040px] mx-auto px-4 lg:px-8 py-10">
            <Breadcrumbs
              items={[
                { name: 'Home', path: '/' },
                { name: 'Buying Guides', path: '/guides' },
                { name: guide.categoryTag },
              ]}
              className="mb-4"
            />

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#7B7266] mb-3">
              <span className="inline-flex items-center gap-1.5 text-[#0E2C68]">
                <BookOpen className="w-3.5 h-3.5" />
                {guide.categoryTag}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {guide.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {guide.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-medium text-[#1F1B16] tracking-[-0.02em] leading-[1.18]">
              {guide.h1}
            </h1>

            <p className="text-base text-[#5E554A] leading-relaxed mt-4">
              {guide.summary}
            </p>

            <div className="mt-7 rounded-[14px] overflow-hidden border border-[rgba(31,27,22,0.09)] bg-[#F7F4EE] aspect-[16/9] max-h-[420px] w-full">
              <img
                src={guide.heroImage}
                alt={guide.h1}
                width={960}
                height={540}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Article Body */}
        <div className="max-w-[1040px] mx-auto px-4 lg:px-8 py-10 space-y-8">
          {guide.sections.map((section) => (
            <section
              key={section.heading}
              className="bg-white border border-[rgba(31,27,22,0.09)] rounded-[14px] p-6 sm:p-8"
            >
              <h2 className="text-xl sm:text-2xl font-medium text-[#1F1B16] tracking-tight">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm sm:text-[15px] text-[#5E554A] leading-relaxed">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 list-disc pl-5 text-sm sm:text-[15px] text-[#1F1B16]">
                  {section.bullets.map((b, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Comparison Table */}
          {guide.comparisonRows && guide.comparisonHeaders && (
            <section className="bg-white border border-[rgba(31,27,22,0.09)] rounded-[14px] p-6 sm:p-8 overflow-x-auto">
              <h2 className="text-xl font-medium text-[#1F1B16] mb-4">
                Side-by-Side Technical Comparison
              </h2>
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[rgba(31,27,22,0.12)] text-xs font-mono uppercase text-[#7B7266]">
                    {guide.comparisonHeaders.map((col) => (
                      <th key={col} className="py-3 pr-4">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {guide.comparisonRows.map((row) => (
                    <tr
                      key={row.factor}
                      className="border-b border-[rgba(31,27,22,0.06)] last:border-0"
                    >
                      <td className="py-3 pr-4 font-medium text-[#1F1B16]">{row.factor}</td>
                      <td className="py-3 pr-4 text-[#0E2C68] font-medium">{row.primary}</td>
                      <td className="py-3 pr-4 text-[#5E554A]">{row.secondary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* Related Categories Strip */}
          <section className="bg-[#0E2C68] text-white rounded-[14px] p-6 sm:p-7">
            <h2 className="text-lg font-medium">Explore Matching Product Categories</h2>
            <p className="text-sm text-[#DCE4F5] mt-1">
              Jump straight from specifications to active Venkatadri Industries factory SKUs.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {relatedCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className="inline-flex items-center gap-1.5 bg-white text-[#0E2C68] text-xs font-medium px-4 py-2.5 rounded-[8px] hover:bg-[#F7F4EE] transition-colors"
                >
                  <span>{cat.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </section>

          {/* Guide FAQ */}
          <section className="space-y-3">
            <h2 className="text-xl font-medium text-[#1F1B16]">Frequently Asked Questions</h2>
            {guide.faqs.map((faq) => (
              <details
                key={faq.q}
                open
                className="group bg-white border border-[rgba(31,27,22,0.09)] rounded-[12px] p-5"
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
          </section>
        </div>
      </article>

      {/* Recommended Products Linked from Guide */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 pb-12">
        <h2 className="text-2xl font-medium text-[#1F1B16] tracking-tight mb-6">
          Recommended Factory Models
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedProducts.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </section>

      <RelatedLinksBlock excludePath={guide.path} />

      <QuickSpecModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
