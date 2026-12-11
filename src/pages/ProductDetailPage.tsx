import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Check,
  Plus,
  MessageCircle,
  Printer,
  ShieldCheck,
  Ruler,
  Layers,
  Award,
  ChevronDown,
} from 'lucide-react';
import { getProductBySlug, PRODUCTS, ProductItem } from '../data/products';
import { useQuote } from '../context/QuoteContext';
import { COMPANY } from '../data/company';
import { ProductCard } from '../components/common/ProductCard';
import { QuickSpecModal } from '../components/common/QuickSpecModal';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { RelatedLinksBlock } from '../components/seo/RelatedLinksBlock';
import { buildCanonicalUrl } from '../lib/seo/config';
import { getProductMeta } from '../lib/seo/metadata';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildProductSchema,
  getIndicativePrice,
} from '../lib/seo/schemas';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addItem } = useQuote();

  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState('');
  const [quantity, setQuantity] = useState(10);
  const [customNotes, setCustomNotes] = useState('');
  const [activeTab, setActiveTab] = useState<'specs' | 'materials' | 'care'>('specs');
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);

  const productFaqs = useMemo(() => {
    if (!product) return [];
    return [
      {
        q: `Can ${product.sku} ${product.name} dimensions or gauge be customized?`,
        a: `Yes. Standard dimensions are ${product.dimensions} using ${product.materialGrade} (${product.gaugeSummary}), and our IDA Autonagar Visakhapatnam CNC plant fabricates custom sizes and sheet gauges for institutional BOQs.`,
      },
      {
        q: `What is the delivery timeline for ${product.sku} in Vizag and Andhra Pradesh?`,
        a: 'Ready-stock models ship within 24–72 hours across Visakhapatnam, while custom batch fabrication orders complete in 7–15 working days with installation support.',
      },
      {
        q: `What rust protection coating is applied to ${product.name}?`,
        a: 'Each unit undergoes chemical degreasing, derusting, and phosphating followed by 40–60 micron electrostatic baked powder coating (or satin SS 304/316 finish on stainless steel variants).',
      },
    ];
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <SeoHead
          title="Product Model Not Found | Venkatadri Industries"
          description="Browse all 57 Venkatadri Industries steel, office, institutional, industrial, and pharma furniture models."
          canonical={buildCanonicalUrl('/products')}
          robots="noindex, follow"
        />
        <h1 className="text-2xl font-medium text-[#1F1B16]">Product model not found</h1>
        <p className="text-sm text-[#5E554A] mt-2">
          Browse our full catalog of 57 Venkatadri steel furniture products.
        </p>
        <Link to="/products" className="mt-6 h-11 px-6 text-sm btn-navy">
          Back to catalog
        </Link>
      </div>
    );
  }

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const activeImg = gallery[selectedImgIdx] || product.image;
  const activeFinish = selectedFinish || product.finishOptions[0] || 'Standard Powder Coat';
  const indicativePrice = getIndicativePrice(product.sku);
  const productMeta = getProductMeta(product);
  const productSchemas = [
    buildProductSchema(product),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: product.categoryLabel, path: `/category/${product.category}` },
      { name: `${product.sku} ${product.name}`, path: `/product/${product.slug}` },
    ]),
    buildFaqSchema(productFaqs),
  ];

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.sku !== product.sku
  ).slice(0, 4);

  const directWa = `https://wa.me/${COMPANY.contacts[0].whatsappRaw}?text=${encodeURIComponent(
    `Hello Venkatadri Industries,\nI need a quotation for:\nModel: ${product.sku} — ${product.name}\nQuantity: ${quantity} units\nFinish: ${activeFinish}\n${customNotes ? `Custom Note: ${customNotes}` : ''}`
  )}`;

  return (
    <div className="bg-white">
      <SeoHead
        title={productMeta.title}
        description={productMeta.description}
        canonical={productMeta.canonical}
        ogType="product"
        ogImage={productMeta.ogImage}
        schemas={productSchemas}
      />
      <div className="bg-[#F7F4EE] border-b border-[rgba(31,27,22,0.09)]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-3.5">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: product.categoryLabel, path: `/category/${product.category}` },
              { name: `${product.sku} — ${product.name}` },
            ]}
          />
        </div>
      </div>

      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-[16px] border border-[rgba(31,27,22,0.1)] aspect-[6/5] p-6 flex items-center justify-center overflow-hidden">
            <img
              src={activeImg}
              alt={`${product.sku} ${product.name} — ${product.materialGrade}, ${product.dimensions}`}
              width={600}
              height={500}
              loading="eager"
              fetchPriority="high"
              className="max-h-full max-w-full object-contain"
            />
          </div>

          {gallery.length > 1 && (
            <div className="flex items-center gap-3">
              {gallery.map((g, i) => (
                <button
                  key={g}
                  onClick={() => setSelectedImgIdx(i)}
                  className={`w-24 h-20 rounded-[10px] border p-1.5 bg-white overflow-hidden cursor-pointer ${
                    i === selectedImgIdx ? 'border-[#0E2C68]' : 'border-[rgba(31,27,22,0.12)]'
                  }`}
                >
                  <img
                    src={g}
                    alt={`${product.sku} ${product.name} view ${i + 1}`}
                    width={96}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Specifications & Actions */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2 text-xs">
              <span className="font-mono font-medium px-2 py-0.5 rounded-[4px] bg-[#F7F4EE] border border-[rgba(31,27,22,0.1)] text-[#0E2C68]">
                {product.sku}
              </span>
              <span className="text-[#5E554A]">{product.categoryLabel}</span>
              <span className="text-[#7B7266]">·</span>
              <span className="text-[#1F1B16]">{product.subCategory}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-medium text-[#1F1B16] leading-tight tracking-[-0.015em]">
              {product.name}
            </h1>
            {product.modelAlias && (
              <p className="text-xs font-medium text-[#7B7266] mt-1">
                Tender designation: {product.modelAlias}
              </p>
            )}
            <p className="text-sm sm:text-base text-[#5E554A] mt-3 leading-relaxed">
              {product.fullDescription}
            </p>
            <div className="mt-4 inline-flex flex-wrap items-baseline gap-2.5 px-3.5 py-2 rounded-[8px] bg-[#F7F4EE] border border-[rgba(31,27,22,0.09)]">
              <span className="text-xs font-mono uppercase tracking-wider text-[#7B7266]">
                Indicative Ex-Works Base
              </span>
              <span className="text-lg font-mono font-medium text-[#0E2C68] tabular-nums">
                ₹{indicativePrice.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-[#5E554A]">
                (Bulk BOQ Discounts &amp; Custom Gauge Available)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F7F4EE] rounded-[12px] p-4 border border-[rgba(31,27,22,0.08)] text-xs">
            <div className="flex items-start gap-2.5">
              <Ruler className="w-4 h-4 text-[#0E2C68] shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="font-medium text-[#1F1B16]">Dimensions</p>
                <p className="text-[#5E554A] mt-0.5">{product.dimensions}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Layers className="w-4 h-4 text-[#0E2C68] shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="font-medium text-[#1F1B16]">Material & gauge</p>
                <p className="text-[#5E554A] mt-0.5">{product.materialGrade}</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-[#5E554A] mb-2">
              Finish option: <span className="text-[#1F1B16]">{activeFinish}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.finishOptions.map((fin) => (
                <button
                  key={fin}
                  onClick={() => setSelectedFinish(fin)}
                  className={`h-9 px-3 rounded-[8px] text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    activeFinish === fin
                      ? 'bg-[#0E2C68] text-white border-[#0E2C68]'
                      : 'bg-white text-[#1F1B16] border-[rgba(31,27,22,0.14)] hover:border-[#0E2C68]'
                  }`}
                >
                  {fin}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
            <div className="sm:col-span-4">
              <label className="text-xs font-medium text-[#5E554A] block mb-1">Estimated qty</label>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                className="w-full h-11 px-3 rounded-[8px] border border-[rgba(31,27,22,0.16)] text-sm font-mono tabular-nums outline-none focus:border-[#0E2C68]"
              />
            </div>
            <div className="sm:col-span-8">
              <label className="text-xs font-medium text-[#5E554A] block mb-1">
                Custom dimensions or branding note
              </label>
              <input
                type="text"
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="18G top, institution logo cutout"
                className="w-full h-11 px-3 rounded-[8px] border border-[rgba(31,27,22,0.16)] text-sm outline-none focus:border-[#0E2C68]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => addItem(product, quantity, activeFinish, customNotes)}
              className="flex-1 min-w-[180px] h-11 px-5 text-sm btn-primary cursor-pointer"
            >
              <Plus className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span>Add to quote list</span>
            </button>
            <a
              href={directWa}
              target="_blank"
              rel="noreferrer"
              className="h-11 px-5 rounded-[8px] bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span>WhatsApp quote</span>
            </a>
            <button
              onClick={() => window.print()}
              className="h-11 px-4 text-sm btn-secondary cursor-pointer"
              title="Print Spec Sheet"
            >
              <Printer className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span>Print spec</span>
            </button>
          </div>

          <div className="pt-3 border-t border-[rgba(31,27,22,0.08)] grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-[#5E554A]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0E2C68] shrink-0" strokeWidth={1.5} />
              <span>ISO / BIFMA</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#0E2C68] shrink-0" strokeWidth={1.5} />
              <span>JSW / TATA</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#0E2C68] shrink-0" strokeWidth={1.5} />
              <span>40–60 μm coat</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#0E2C68] shrink-0" strokeWidth={1.5} />
              <span className="font-mono text-[11px]">{COMPANY.gstNo}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F7F4EE] border-y border-[rgba(31,27,22,0.09)]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-medium text-[#1F1B16] mb-6">
            Engineering highlights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {product.highlights.map((hl, i) => (
              <div key={hl} className="bg-white rounded-[12px] border border-[rgba(31,27,22,0.09)] p-5">
                <span className="font-mono text-xs text-[#0E2C68]">0{i + 1}</span>
                <p className="text-sm text-[#1F1B16] mt-1.5 leading-relaxed">{hl}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 py-12">
        <div className="flex items-center gap-2 border-b border-[rgba(31,27,22,0.1)] mb-6 overflow-x-auto no-scrollbar">
          {[
            ['specs', 'Technical specifications'],
            ['materials', 'Approved material brands'],
            ['care', 'Surface care & warranty'],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === key
                  ? 'border-[#0E2C68] text-[#0E2C68]'
                  : 'border-transparent text-[#7B7266] hover:text-[#1F1B16]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === 'specs' && (
          <div className="bg-[#F7F4EE] rounded-[12px] border border-[rgba(31,27,22,0.09)] overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {product.specs.map((row, idx) => (
                  <tr key={row.label} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F4EE]'}>
                    <td className="px-5 py-3.5 font-medium text-[#1F1B16] w-1/3 border-r border-[rgba(31,27,22,0.08)]">
                      {row.label}
                    </td>
                    <td className="px-5 py-3.5 text-[#5E554A]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'materials' && (
          <div className="bg-[#F7F4EE] rounded-[12px] border border-[rgba(31,27,22,0.09)] p-6 space-y-3 text-sm text-[#5E554A]">
            <p><strong className="text-[#1F1B16] font-medium">Sheet Steel & Galvanized Raw Material:</strong> TATA Steel, JSW Steel, and Jindal Prime CRCA / GI / SS 316.</p>
            <p><strong className="text-[#1F1B16] font-medium">Tubular Framing:</strong> APL Apollo Prime Square, Rectangular, and Round ERW Steel Pipes.</p>
            <p><strong className="text-[#1F1B16] font-medium">Powder Coating & Hardware:</strong> RapidCoat Epoxy-Polyester Coating, Ebco Telescopic Channels, Unbrako Fasteners, and Godrej Cam/3-Way Locks.</p>
            <p><strong className="text-[#1F1B16] font-medium">Pre-Laminated Boards & Plywood:</strong> Action TESA, Associate Laminates, and Greenply Plywood with 2 mm PVC Edge Lipping.</p>
          </div>
        )}

        {activeTab === 'care' && (
          <div className="bg-[#F7F4EE] rounded-[12px] border border-[rgba(31,27,22,0.09)] p-6 space-y-2.5 text-sm text-[#5E554A]">
            <p>• Wipe steel surfaces using a soft microfiber cloth and mild non-abrasive cleanser.</p>
            <p>• Avoid harsh acidic cleaners on 40–60 micron powder-coated finishes; SS 316 cleanroom units support hospital-grade disinfectants.</p>
            <p>• Annual bolt tightness and telescopic glide inspection services available through our Autonagar service team.</p>
          </div>
        )}
      </section>

      {/* Product FAQs */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 pb-12">
        <h2 className="text-xl sm:text-2xl font-medium text-[#1F1B16] mb-5">
          Frequently Asked Questions — {product.sku}
        </h2>
        <div className="space-y-3 max-w-4xl">
          {productFaqs.map((faq) => (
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
      </section>

      {related.length > 0 && (
        <section className="py-12 bg-white border-t border-[rgba(31,27,22,0.09)]">
          <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
            <h2 className="text-2xl font-medium text-[#1F1B16] mb-6">
              More in {product.categoryLabel}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((rp) => (
                <ProductCard key={rp.sku} product={rp} onQuickView={setQuickViewProduct} />
              ))}
            </div>
          </div>
        </section>
      )}

      <RelatedLinksBlock excludePath={`/product/${product.slug}`} />

      <QuickSpecModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
};
