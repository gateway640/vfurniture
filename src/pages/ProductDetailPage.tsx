import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Plus,
  Minus,
  MessageCircle,
  Printer,
  ShieldCheck,
  Ruler,
  Layers,
  Award,
  ChevronDown,
  ArrowRight,
  Tag,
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
  const [pincode, setPincode] = useState('530012');
  const [pincodeChecked, setPincodeChecked] = useState(false);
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
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <SeoHead
          title="Product Model Not Found | Venkatadri Industries"
          description="Browse all 57 Venkatadri Industries steel, office, institutional, industrial, and pharma furniture models."
          canonical={buildCanonicalUrl('/products')}
          robots="noindex, follow"
        />
        <h1 className="text-2xl font-medium text-[#1E222B]">Product model not found</h1>
        <p className="text-sm text-[#5C626E] mt-2">
          Browse our full catalog of 57 Venkatadri steel furniture products.
        </p>
        <Link to="/products" className="mt-6 h-11 px-7 text-sm btn-primary">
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
    <div className="bg-[#F6F4EF]">
      <SeoHead
        title={productMeta.title}
        description={productMeta.description}
        canonical={productMeta.canonical}
        ogType="product"
        ogImage={productMeta.ogImage}
        ogImageAlt={productMeta.ogImageAlt}
        schemas={productSchemas}
      />

      {/* Top Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-5 pb-3">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: product.categoryLabel, path: `/category/${product.category}` },
            { name: `${product.sku} — ${product.name}` },
          ]}
        />
      </div>

      {/* Main Exact Interio 2-Column Split (Left Studio Canvas + Right Spec & Buy Desk) */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Gallery matching Interio true_pdp_top/bottom */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-[#F6F4EF] border border-[#E1E5EB] aspect-[4/3] p-6 sm:p-10 flex items-center justify-center overflow-hidden">
            <span className="absolute top-4 left-4 bg-[#EAECF0] text-[#1E222B] text-xs font-medium px-2.5 py-1 font-mono">
              {product.sku} · Direct Factory
            </span>
            <img
              src={activeImg}
              alt={`${product.sku} ${product.name} — ${product.materialGrade}, ${product.dimensions}`}
              width={640}
              height={480}
              loading="eager"
              fetchPriority="high"
              className="max-h-full max-w-full object-contain mix-blend-multiply"
            />
          </div>

          {gallery.length > 1 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {gallery.map((g, i) => (
                <button
                  key={g}
                  onClick={() => setSelectedImgIdx(i)}
                  className={`aspect-square border p-2 bg-[#F6F4EF] overflow-hidden cursor-pointer ${
                    i === selectedImgIdx ? 'border-[#082462]' : 'border-[#E1E5EB] hover:border-[#1E222B]'
                  }`}
                >
                  <img
                    src={g}
                    alt={`${product.sku} ${product.name} view ${i + 1}`}
                    width={160}
                    height={160}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Specs & Quote Panel matching Interio PDP */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <p className="text-xs font-mono text-[#5C626E] mb-1">
              {product.categoryLabel} · {product.subCategory}
            </p>
            <h1 className="text-2xl sm:text-[28px] font-medium text-[#1E222B] leading-snug">
              {product.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#5C626E] mt-1">
              {product.gaugeSummary} · {product.materialGrade}
            </p>
            {product.modelAlias && (
              <p className="text-xs text-[#5C626E] mt-1">
                Tender designation: {product.modelAlias}
              </p>
            )}
          </div>

          {/* Price Line */}
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-2xl sm:text-3xl font-semibold text-[#1E222B] tabular-nums">
              ₹{indicativePrice.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-[#5C626E]">Indicative Ex-Works Base</span>
            <span className="text-xs font-medium text-[#082462]">Bulk BOQ Pricing</span>
          </div>

          {/* Interio-style Bulk / Institutional Offer Card */}
          <div className="bg-white border border-[#E1E5EB] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#082462] shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#082462]">
                  Institutional &amp; Bulk Tenders
                </span>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-3 py-1 bg-[#082462] text-white text-xs font-semibold rounded-[2px] hover:opacity-90"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <p className="text-xs text-[#5C626E] leading-relaxed">
              Direct ex-factory rates for schools, colleges, corporates &amp; PSUs with GST 37AASFV8330L2ZB compliance.
            </p>
          </div>

          {/* Description & Key Metrics */}
          <p className="text-sm text-[#1E222B] leading-relaxed">{product.fullDescription}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F6F4EF] border border-[#E1E5EB] p-3.5 text-xs">
            <div className="flex items-start gap-2">
              <Ruler className="w-4 h-4 text-[#082462] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#1E222B]">Dimensions</p>
                <p className="text-[#5C626E] mt-0.5">{product.dimensions}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Layers className="w-4 h-4 text-[#082462] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#1E222B]">Base Material</p>
                <p className="text-[#5C626E] mt-0.5">{product.materialGrade}</p>
              </div>
            </div>
          </div>

          {/* Finish Color Picker */}
          <div>
            <p className="text-xs font-medium text-[#1E222B] mb-2">
              Finish Color: <span className="text-[#5C626E]">{activeFinish}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.finishOptions.map((fin) => (
                <button
                  key={fin}
                  onClick={() => setSelectedFinish(fin)}
                  className={`h-9 px-3 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    activeFinish === fin
                      ? 'bg-white text-[#1E222B] border-b-2 border-[#082462] border-[#1E222B] font-semibold'
                      : 'bg-white text-[#5C626E] border-[#D1D6DE] hover:border-[#1E222B]'
                  }`}
                >
                  {fin}
                </button>
              ))}
            </div>
          </div>

          {/* Delivery & Assembly Pincode Check (Matching Interio PDP) */}
          <div className="bg-white border border-[#E1E5EB] p-4">
            <p className="text-xs font-medium text-[#1E222B] mb-2">
              Check Vizag &amp; AP delivery &amp; fitting
            </p>
            <div className="flex items-center gap-3">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => {
                  setPincode(e.target.value);
                  setPincodeChecked(false);
                }}
                placeholder="Enter pincode (e.g. 530012)"
                className="flex-1 h-9 text-xs border-b border-[#C4CBD5] focus:border-[#082462] outline-none text-[#1E222B]"
              />
              <button
                type="button"
                onClick={() => setPincodeChecked(true)}
                className="text-xs font-semibold text-[#1E222B] hover:text-[#082462] border-b border-[#1E222B] pb-0.5 cursor-pointer"
              >
                Check
              </button>
            </div>
            {pincodeChecked && (
              <p className="text-xs text-[#16A34A] mt-2">
                {pincode.startsWith('53')
                  ? `Direct Gajuwaka plant truck dispatch available to ${pincode} within 24–72 hrs.`
                  : `Scheduled institutional freight & fitting team dispatch available for ${pincode}.`}
              </p>
            )}
          </div>

          {/* Custom Notes */}
          <div>
            <label className="text-xs font-medium text-[#1E222B] block mb-1">
              Custom dimensions or laser branding note
            </label>
            <input
              type="text"
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="18G top, institution logo perforation"
              className="w-full h-10 px-3 bg-white border border-[#D1D6DE] focus:border-[#082462] text-xs outline-none text-[#1E222B]"
            />
          </div>

          {/* Quantity Counter + Coral Asymmetric Add to Quote CTA */}
          <div className="bg-white border border-[#D1D6DE] p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center border border-[#D1D6DE] h-11 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 h-full hover:bg-[#F6F4EF] text-[#1E222B] cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="w-12 text-center text-sm font-mono tabular-nums outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 h-full hover:bg-[#F6F4EF] text-[#1E222B] cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={() => addItem(product, quantity, activeFinish, customNotes)}
                className="flex-1 min-w-[180px] h-11 px-6 text-sm btn-primary cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0" />
                <span>Add to Quote List</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={directWa}
                target="_blank"
                rel="noreferrer"
                className="h-10 px-4 bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors rounded-[2px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp Quote</span>
              </a>
              <button
                onClick={() => window.print()}
                className="h-10 px-4 text-xs btn-secondary cursor-pointer"
                title="Print Spec Sheet"
              >
                <Printer className="w-4 h-4 shrink-0" />
                <span>Print Spec Sheet</span>
              </button>
            </div>
          </div>

          <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-[#5C626E]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#082462] shrink-0" />
              <span>ISO / BIFMA</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#082462] shrink-0" />
              <span>JSW / TATA</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>40–60 μm Coat</span>
            </div>
            <div className="font-mono">{COMPANY.gstNo}</div>
          </div>
        </div>
      </section>

      {/* Highlights Band */}
      <section className="py-12 bg-white border-y border-[#E1E5EB]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <h2 className="text-xl sm:text-2xl font-medium text-[#1E222B] mb-6">
            Engineering highlights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {product.highlights.map((hl, i) => (
              <div key={hl} className="bg-[#FAF8F5] border border-[#E1E5EB] p-5">
                <span className="font-mono text-xs text-[#082462] font-semibold">0{i + 1}</span>
                <p className="text-sm text-[#1E222B] mt-1.5 leading-relaxed">{hl}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs Tabs */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 py-12">
        <div className="flex items-center gap-2 border-b border-[#D1D6DE] mb-6 overflow-x-auto no-scrollbar">
          {[
            ['specs', 'Technical specifications'],
            ['materials', 'Approved material brands'],
            ['care', 'Surface care & warranty'],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`px-5 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === key
                  ? 'border-[#082462] text-[#1E222B]'
                  : 'border-transparent text-[#5C626E] hover:text-[#1E222B]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === 'specs' && (
          <div className="bg-white border border-[#D1D6DE] overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {product.specs.map((row, idx) => (
                  <tr key={row.label} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F5]'}>
                    <td className="px-5 py-3.5 font-medium text-[#1E222B] w-1/3 border-r border-[#E1E5EB]">
                      {row.label}
                    </td>
                    <td className="px-5 py-3.5 text-[#5C626E]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'materials' && (
          <div className="bg-white border border-[#D1D6DE] p-6 space-y-3 text-sm text-[#5C626E]">
            <p><strong className="text-[#1E222B] font-medium">Sheet Steel &amp; Galvanized Raw Material:</strong> TATA Steel, JSW Steel, and Jindal Prime CRCA / GI / SS 316.</p>
            <p><strong className="text-[#1E222B] font-medium">Tubular Framing:</strong> APL Apollo Prime Square, Rectangular, and Round ERW Steel Pipes.</p>
            <p><strong className="text-[#1E222B] font-medium">Powder Coating &amp; Hardware:</strong> RapidCoat Epoxy-Polyester Coating, Ebco Telescopic Channels, Unbrako Fasteners, and Godrej Cam/3-Way Locks.</p>
            <p><strong className="text-[#1E222B] font-medium">Pre-Laminated Boards &amp; Plywood:</strong> Action TESA, Associate Laminates, and Greenply Plywood with 2 mm PVC Edge Lipping.</p>
          </div>
        )}

        {activeTab === 'care' && (
          <div className="bg-white border border-[#D1D6DE] p-6 space-y-2.5 text-sm text-[#5C626E]">
            <p>• Wipe steel surfaces using a soft microfiber cloth and mild non-abrasive cleanser.</p>
            <p>• Avoid harsh acidic cleaners on 40–60 micron powder-coated finishes; SS 316 cleanroom units support hospital-grade disinfectants.</p>
            <p>• Annual bolt tightness and telescopic glide inspection services available through our Autonagar service team.</p>
          </div>
        )}
      </section>

      {/* Product FAQs */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 pb-12">
        <h2 className="text-xl sm:text-2xl font-medium text-[#1E222B] mb-4">
          Frequently Asked Questions — {product.sku}
        </h2>
        <div className="border-t border-b border-[#D1D6DE] divide-y divide-[#D1D6DE]">
          {productFaqs.map((faq) => (
            <details key={faq.q} open className="group py-4 bg-white px-4">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-medium text-sm sm:text-base text-[#1E222B]">
                <span>{faq.q}</span>
                <ChevronDown className="w-4 h-4 text-[#5C626E] shrink-0 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-sm text-[#5C626E] leading-relaxed mt-3">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-12 bg-white border-t border-[#E1E5EB]">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
            <h2 className="text-2xl font-medium text-[#1E222B] mb-7">
              More in {product.categoryLabel}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
