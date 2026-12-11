import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';
import { BUYING_GUIDES } from '../data/seoPages';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { RelatedLinksBlock } from '../components/seo/RelatedLinksBlock';
import {
  buildCanonicalUrl,
  formatSeoDescription,
  formatSeoTitle,
} from '../lib/seo/config';
import { buildBreadcrumbSchema, buildFurnitureStoreSchema } from '../lib/seo/schemas';

export const GuidesIndexPage: React.FC = () => {
  const title = formatSeoTitle('Steel Furniture Buying Guides & Material Specs');
  const description = formatSeoDescription(
    'Technical buying guides by Venkatadri Industries: Galvanized steel vs teak wood in Vizag coastal climate, CRCA vs GI vs SS 316, compactors & benches.'
  );
  const canonical = buildCanonicalUrl('/guides');

  const schemas = useMemo(
    () => [
      buildFurnitureStoreSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Buying Guides', path: '/guides' },
      ]),
    ],
    []
  );

  return (
    <div className="bg-[#F7F4EE] min-h-screen">
      <SeoHead
        title={title}
        description={description}
        canonical={canonical}
        ogType="website"
        ogImage="/images/machinery/CNC-Laser-Cutting-Machine-Fiber.jpg"
        schemas={schemas}
      />

      <section className="bg-white border-b border-[rgba(31,27,22,0.09)]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-10 sm:py-12">
          <Breadcrumbs
            items={[{ name: 'Home', path: '/' }, { name: 'Buying Guides' }]}
            className="mb-4"
          />
          <p className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-[#0E2C68]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Technical Knowledge Base · Visakhapatnam Plant</span>
          </p>
          <h1 className="text-3xl sm:text-4xl font-medium text-[#1F1B16] tracking-[-0.02em] mt-2 max-w-4xl">
            Steel Furniture Buying Guides &amp; Material Specifications
          </h1>
          <p className="text-base text-[#5E554A] leading-relaxed mt-3 max-w-3xl">
            Field-tested comparison guides written for facility engineers, campus registrars,
            pharma QA teams, and homeowners choosing between CRCA, Galvanized Iron (GI), SS 316,
            and laminated timber in Indian coastal climates.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BUYING_GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="bg-white border border-[rgba(31,27,22,0.09)] hover:border-[rgba(14,44,104,0.3)] rounded-[14px] overflow-hidden flex flex-col transition-colors"
            >
              <Link to={guide.path} className="block aspect-[16/10] bg-[#F7F4EE] overflow-hidden">
                <img
                  src={guide.heroImage}
                  alt={guide.h1}
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                />
              </Link>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 text-xs text-[#7B7266]">
                  <span className="font-mono text-[#0E2C68]">{guide.categoryTag}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {guide.readTime}
                  </span>
                </div>

                <h2 className="text-lg font-medium text-[#1F1B16] mt-2.5 leading-snug">
                  <Link to={guide.path} className="hover:text-[#0E2C68] transition-colors">
                    {guide.h1}
                  </Link>
                </h2>

                <p className="text-sm text-[#5E554A] mt-2 line-clamp-3 leading-relaxed flex-1">
                  {guide.summary}
                </p>

                <Link
                  to={guide.path}
                  className="mt-4 pt-3 border-t border-[rgba(31,27,22,0.08)] inline-flex items-center gap-1.5 text-sm font-medium text-[#0E2C68] hover:underline"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <RelatedLinksBlock excludePath="/guides" />
    </div>
  );
};
