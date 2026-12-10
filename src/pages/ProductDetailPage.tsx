import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  Plus,
  MessageCircle,
  Printer,
  ShieldCheck,
  Ruler,
  Layers,
  Award,
} from 'lucide-react';
import { getProductBySlug, PRODUCTS, ProductItem } from '../data/products';
import { useQuote } from '../context/QuoteContext';
import { COMPANY } from '../data/company';
import { ProductCard } from '../components/common/ProductCard';
import { QuickSpecModal } from '../components/common/QuickSpecModal';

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

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-[#2F2B28]">Product Model Not Found</h1>
        <p className="text-sm text-[#6B645E] mt-2">
          Browse our full catalog of 57+ Venkatadri steel furniture products.
        </p>
        <Link to="/products" className="inline-block mt-6 px-6 py-3 text-sm font-bold btn-interio-navy">
          Back to Catalog
        </Link>
      </div>
    );
  }

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const activeImg = gallery[selectedImgIdx] || product.image;
  const activeFinish = selectedFinish || product.finishOptions[0] || 'Standard Powder Coat';

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.sku !== product.sku
  ).slice(0, 4);

  const directWa = `https://wa.me/${COMPANY.contacts[0].whatsappRaw}?text=${encodeURIComponent(
    `Hello Venkatadri Industries,\nI need a quotation for:\nModel: ${product.sku} — ${product.name}\nQuantity: ${quantity} units\nFinish: ${activeFinish}\n${customNotes ? `Custom Note: ${customNotes}` : ''}`
  )}`;

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="bg-[#FAF8F5] border-b border-[#E3DDD6]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3.5 text-xs text-[#6B645E] flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#0E2C68]">Home</Link>
          <span>/</span>
          <Link to={`/category/${product.category}`} className="hover:text-[#0E2C68]">
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="font-bold text-[#2F2B28]">{product.sku} — {product.name}</span>
        </div>
      </div>

      {/* Main PDP Hero Section (Mirroring Interio PDP Layout) */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative bg-white rounded-2xl border border-[#E3DDD6] aspect-[6/5] p-6 flex items-center justify-center overflow-hidden">
            <img
              src={activeImg}
              alt={product.name}
              className="max-h-full max-w-full object-contain"
            />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#0E2C68] text-white text-xs font-bold">
              SKU: {product.sku}
            </span>
          </div>

          {gallery.length > 1 && (
            <div className="flex items-center gap-3">
              {gallery.map((g, i) => (
                <button
                  key={g}
                  onClick={() => setSelectedImgIdx(i)}
                  className={`w-24 h-20 rounded-xl border p-1.5 bg-white overflow-hidden cursor-pointer ${
                    i === selectedImgIdx ? 'border-[#0E2C68] ring-2 ring-[#0E2C68]/20' : 'border-[#E3DDD6]'
                  }`}
                >
                  <img src={g} alt="" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Details & Quote Configurator */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF5D55]">
                {product.categoryLabel}
              </span>
              <span className="text-xs text-[#978F88]">•</span>
              <span className="text-xs font-semibold text-[#0E2C68]">{product.subCategory}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2F2B28] leading-tight">
              {product.name}
            </h1>
            {product.modelAlias && (
              <p className="text-xs font-semibold text-[#78716A] mt-1">
                Institutional / Tender Designation: {product.modelAlias}
              </p>
            )}
            <p className="text-sm sm:text-base text-[#5C554F] mt-3 leading-relaxed">
              {product.fullDescription}
            </p>
          </div>

          {/* Core Engineering Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F5F0EA] rounded-2xl p-4 border border-[#E3DDD6] text-xs">
            <div className="flex items-start gap-2.5">
              <Ruler className="w-4 h-4 text-[#0E2C68] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#2F2B28]">Dimensions</p>
                <p className="text-[#5C554F] mt-0.5">{product.dimensions}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Layers className="w-4 h-4 text-[#0E2C68] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#2F2B28]">Material & Gauge</p>
                <p className="text-[#5C554F] mt-0.5">{product.materialGrade}</p>
              </div>
            </div>
          </div>

          {/* Finish Color Options */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4A4541] mb-2">
              Powder Coat / Laminate Finish: <span className="text-[#0E2C68]">{activeFinish}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.finishOptions.map((fin) => (
                <button
                  key={fin}
                  onClick={() => setSelectedFinish(fin)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    activeFinish === fin
                      ? 'bg-[#0E2C68] text-white border-[#0E2C68]'
                      : 'bg-white text-[#4A4541] border-[#E3DDD6] hover:border-[#0E2C68]'
                  }`}
                >
                  {fin}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Custom Note */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
            <div className="sm:col-span-4">
              <label className="text-xs font-bold text-[#4A4541] block mb-1">Estimated Qty</label>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3DDD6] text-sm font-bold outline-none focus:border-[#0E2C68]"
              />
            </div>
            <div className="sm:col-span-8">
              <label className="text-xs font-bold text-[#4A4541] block mb-1">
                Custom Dimensions / Branding Note (Optional)
              </label>
              <input
                type="text"
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="e.g. 18G top, College Name Laser Cut..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3DDD6] text-sm outline-none focus:border-[#0E2C68]"
              />
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => addItem(product, quantity, activeFinish, customNotes)}
              className="flex-1 min-w-[200px] py-3.5 px-6 text-sm font-bold inline-flex items-center justify-center gap-2 btn-interio-primary cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add to BOQ Quote List</span>
            </button>
            <a
              href={directWa}
              target="_blank"
              rel="noreferrer"
              className="py-3.5 px-5 rounded-[20px_3px_3px_3px] bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Quote</span>
            </a>
            <button
              onClick={() => window.print()}
              className="py-3.5 px-4 text-xs font-bold inline-flex items-center gap-1.5 btn-interio-outline cursor-pointer"
              title="Print Spec Sheet"
            >
              <Printer className="w-4 h-4" />
              <span>Print Spec</span>
            </button>
          </div>

          {/* Trust & Plant Badges */}
          <div className="pt-3 border-t border-[#EAE1D5] grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-semibold text-[#4A4541]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0E2C68]" />
              <span>ISO / BIFMA Std</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#0E2C68]" />
              <span>JSW / TATA / Jindal</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#0E2C68]" />
              <span>40–60 μm Coat</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#0E2C68]" />
              <span>GST {COMPANY.gstNo}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose This Product (Mirroring Interio PDP Feature Strip) */}
      <section className="py-12 bg-[#F5F0EA] border-y border-[#E3DDD6]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[#2F2B28] mb-6">
            Why Choose This Model — Engineering Highlights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {product.highlights.map((hl, i) => (
              <div key={hl} className="bg-white rounded-xl border border-[#E3DDD6] p-5">
                <span className="text-xs font-extrabold text-[#FF5D55]">0{i + 1}</span>
                <p className="text-sm font-semibold text-[#2F2B28] mt-1.5 leading-relaxed">{hl}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interio-style Product Details Tabs */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12">
        <div className="flex items-center gap-2 border-b border-[#E3DDD6] mb-6">
          {[
            ['specs', 'Technical Specifications'],
            ['materials', 'Approved Material Brands'],
            ['care', 'Surface Care & Warranty'],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`px-5 py-3 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                activeTab === key
                  ? 'border-[#0E2C68] text-[#0E2C68]'
                  : 'border-transparent text-[#78716A] hover:text-[#2F2B28]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === 'specs' && (
          <div className="bg-[#FAF8F5] rounded-2xl border border-[#E3DDD6] overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {product.specs.map((row, idx) => (
                  <tr key={row.label} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F5]'}>
                    <td className="px-5 py-3.5 font-bold text-[#2F2B28] w-1/3 border-r border-[#EAE1D5]">
                      {row.label}
                    </td>
                    <td className="px-5 py-3.5 text-[#4A4541]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'materials' && (
          <div className="bg-[#FAF8F5] rounded-2xl border border-[#E3DDD6] p-6 space-y-3 text-sm text-[#4A4541]">
            <p><strong>Sheet Steel & Galvanized Raw Material:</strong> TATA Steel, JSW Steel & Jindal Prime CRCA / GI / SS 316.</p>
            <p><strong>Tubular Framing:</strong> APL Apollo Prime Square, Rectangular & Round ERW Steel Pipes.</p>
            <p><strong>Powder Coating & Hardware:</strong> RapidCoat Epoxy-Polyester Coating, Ebco Telescopic Channels, Unbrako Fasteners & Godrej Cam/3-Way Locks.</p>
            <p><strong>Pre-Laminated Boards & Plywood:</strong> Action TESA, Associate Laminates & Greenply Plywood with 2 mm PVC Edge Lipping.</p>
          </div>
        )}

        {activeTab === 'care' && (
          <div className="bg-[#FAF8F5] rounded-2xl border border-[#E3DDD6] p-6 space-y-2.5 text-sm text-[#4A4541]">
            <p>• Wipe steel surfaces using a clean soft microfiber cloth and mild non-abrasive cleanser.</p>
            <p>• Avoid harsh acidic cleaners on 40–60 micron powder-coated finishes; SS 316 cleanroom units support hospital-grade disinfectants.</p>
            <p>• Annual bolt tightness and telescopic glide inspection services available through our Autonagar service team.</p>
          </div>
        )}
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-12 bg-[#FAF8F5] border-t border-[#E3DDD6]">
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
            <h2 className="text-2xl font-bold text-[#2F2B28] mb-6">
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

      <QuickSpecModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
};
