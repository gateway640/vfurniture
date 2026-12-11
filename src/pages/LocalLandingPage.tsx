import React, { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Truck, ShieldCheck, PhoneCall, ArrowRight, ChevronDown } from 'lucide-react';
import { LOCAL_SEO_PAGES, LocalSeoPage } from '../data/seoPages';
import { PRODUCTS, ProductItem } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { COMPANY } from '../data/company';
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
  buildFurnitureStoreSchema,
} from '../lib/seo/schemas';

interface LocalLandingPageProps {
  pageSlug?: string;
}

export const LocalLandingPage: React.FC<LocalLandingPageProps> = ({ pageSlug }) => {
  const { pathname } = useLocation();
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);

  const page: LocalSeoPage = useMemo(() => {
    const clean = (pageSlug || pathname.replace(/^\/+|\/+$/g, '')).toLowerCase();
    return LOCAL_SEO_PAGES.find((p) => p.slug === clean) || LOCAL_SEO_PAGES[0];
  }, [pageSlug, pathname]);

  const featuredProducts = useMemo(
    () =>
      page.featuredSlugs
        .map((s) => PRODUCTS.find((p) => p.slug === s))
        .filter((p): p is ProductItem => Boolean(p)),
    [page]
  );

  const linkedCategories = useMemo(
    () => CATEGORIES.filter((c) => page.categorySlugs.includes(c.slug)),
    [page]
  );

  const title = formatSeoTitle(page.seoTitle);
  const description = formatSeoDescription(page.seoDescription);
  const canonical = buildCanonicalUrl(page.path);
  const ogImage = featuredProducts[0]?.image || '/images/hero/hero-office-workstation.jpg';

  const schemas = useMemo(
    () => [
      buildFurnitureStoreSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Furniture in Vizag', path: '/furniture-in-vizag' },
        { name: page.locationLabel, path: page.path },
      ]),
      buildCollectionSchema(page.h1, description, page.path, featuredProducts),
      buildFaqSchema(page.faqs),
    ],
    [page, description, featuredProducts]
  );

  return (
    <div className="bg-[#F7F4EE] min-h-screen">
      <SeoHead
        title={title}
        description={description}
        canonical={canonical}
        ogType="website"
        ogImage={ogImage}
        schemas={schemas}
      />

      {/* Local Hero Header */}
      <section className="bg-white border-b border-[rgba(31,27,22,0.09)]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-10 sm:py-12">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              ...(page.path !== '/furniture-in-vizag'
                ? [{ name: 'Furniture in Vizag', path: '/furniture-in-vizag' }]
                : []),
              { name: page.locationLabel },
            ]}
            className="mb-4"
          />

          <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#0E2C68]">
            {page.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#1F1B16] tracking-[-0.02em] leading-[1.15] mt-2 max-w-4xl">
            {page.h1}
          </h1>
          <p className="text-base text-[#5E554A] leading-relaxed mt-4 max-w-3xl">
            {page.lead}
          </p>

          {/* Service & Factory Key Facts */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#F7F4EE] border border-[rgba(31,27,22,0.08)] rounded-[12px] p-4 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#C93B32] shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#7B7266]">
                  Factory Showroom
                </p>
                <p className="text-sm text-[#1F1B16] font-medium mt-1">
                  IDA Autonagar, Gajuwaka, Visakhapatnam 530012
                </p>
              </div>
            </div>

            <div className="bg-[#F7F4EE] border border-[rgba(31,27,22,0.08)] rounded-[12px] p-4 flex items-start gap-3">
              <Truck className="w-5 h-5 text-[#0E2C68] shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#7B7266]">
                  Dispatch &amp; Fitting
                </p>
                <p className="text-sm text-[#1F1B16] font-medium mt-1">
                  {page.deliveryTimeline}
                </p>
              </div>
            </div>

            <div className="bg-[#F7F4EE] border border-[rgba(31,27,22,0.08)] rounded-[12px] p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#7B7266]">
                  Verified Supply Standards
                </p>
                <p className="text-sm text-[#1F1B16] font-medium mt-1">
                  ISO · BIFMA · GreenGuard · MSME · GST 37AASFV8330L2ZB
                </p>
              </div>
            </div>
          </div>

          {/* Neighborhood Tags */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-[#7B7266] mr-1">Service Areas:</span>
            {page.neighborhoodsCovered.map((zone) => (
              <span
                key={zone}
                className="text-xs px-3 py-1 rounded-[6px] bg-[#F7F4EE] border border-[rgba(31,27,22,0.08)] text-[#1F1B16]"
              >
                {zone}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-navy h-11 px-5 text-sm">
              <span>Request Free Factory Quote</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
            <a
              href={`tel:${COMPANY.contacts[0].phoneRaw}`}
              className="btn-secondary h-11 px-5 text-sm"
            >
              <PhoneCall className="w-4 h-4 shrink-0 text-[#0E2C68]" />
              <span>Call {COMPANY.contacts[0].phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Curated Local Bestsellers Grid */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#7B7266]">
              Factory-Direct Selection
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#1F1B16] tracking-tight mt-1">
              Curated Furniture Models for {page.locationLabel}
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E2C68] hover:underline whitespace-nowrap"
          >
            <span>Browse All {PRODUCTS.length} SKUs</span>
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

      {/* Deep Localized Technical Sections & Category Links */}
      <section className="bg-white border-y border-[rgba(31,27,22,0.09)] py-12">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            {page.deepSections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="text-xl sm:text-2xl font-medium text-[#1F1B16] tracking-tight">
                  {sec.heading}
                </h2>
                <p className="text-sm sm:text-[15px] text-[#5E554A] leading-relaxed mt-2.5">
                  {sec.body}
                </p>
              </div>
            ))}

            <div className="bg-[#F7F4EE] border border-[rgba(31,27,22,0.09)] rounded-[12px] p-5">
              <h3 className="text-sm font-medium text-[#1F1B16]">
                Factory Showroom &amp; Sample Inspection
              </h3>
              <p className="text-sm text-[#5E554A] mt-1.5 leading-relaxed">
                {page.showroomDetails}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#F7F4EE] border border-[rgba(31,27,22,0.09)] rounded-[14px] p-6">
              <h2 className="text-lg font-medium text-[#1F1B16] mb-3">
                Shop Relevant Categories
              </h2>
              <div className="space-y-2.5">
                {linkedCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    className="flex items-center justify-between gap-3 bg-white border border-[rgba(31,27,22,0.08)] hover:border-[#0E2C68] rounded-[10px] px-4 py-3 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#1F1B16]">{cat.name}</p>
                      <p className="text-xs text-[#7B7266]">{cat.tagline}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0E2C68] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-[#0E2C68] text-white rounded-[14px] p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-[#B6C7E8]">
                Direct Sales Desk
              </p>
              <h3 className="text-lg font-medium mt-1">
                Bulk BOQ &amp; Custom Gauge Fabrication
              </h3>
              <p className="text-sm text-[#DCE4F5] mt-2 leading-relaxed">
                Speak directly with Managing Partner {COMPANY.contacts[0].name} (
                {COMPANY.contacts[0].phoneDisplay}) or {COMPANY.contacts[1].name} (
                {COMPANY.contacts[1].phoneDisplay}) for same-day plant quotes.
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-2 bg-white text-[#0E2C68] font-medium text-xs px-4 py-2.5 rounded-[8px] hover:bg-[#F7F4EE] transition-colors"
              >
                <span>Open Enquiry Form</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Local FAQ Section */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 py-12">
        <h2 className="text-2xl font-medium text-[#1F1B16] tracking-tight mb-6">
          Frequently Asked Questions — {page.locationLabel}
        </h2>
        <div className="space-y-3 max-w-4xl">
          {page.faqs.map((item) => (
            <details
              key={item.q}
              open
              className="group bg-white border border-[rgba(31,27,22,0.09)] rounded-[12px] p-5"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-medium text-sm sm:text-base text-[#1F1B16]">
                <span>{item.q}</span>
                <ChevronDown className="w-4 h-4 text-[#7B7266] shrink-0 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-sm text-[#5E554A] leading-relaxed mt-3 pt-3 border-t border-[rgba(31,27,22,0.07)]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <RelatedLinksBlock excludePath={page.path} />

      <QuickSpecModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
