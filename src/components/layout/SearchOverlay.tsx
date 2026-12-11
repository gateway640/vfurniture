import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_TERMS = [
  'VEF 001',
  'Steel Almirah',
  '316 Grade SS',
  'Bunk Bed',
  'Compactor',
  'Hospital Bed',
  'Work Station',
  'Lab Table',
];

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.sku.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        (p.modelAlias && p.modelAlias.toLowerCase().includes(q)) ||
        p.materialGrade.toLowerCase().includes(q) ||
        p.shortSpec.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.dimensions.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-start justify-center pt-12 px-4">
      <div className="bg-white w-full max-w-5xl rounded-[2px] shadow-[0_24px_48px_rgba(74,69,65,0.2)] overflow-hidden border border-[#D1D6DE] animate-modal-pop">
        <div className="p-4 sm:px-6 sm:py-4 border-b border-[#E1E5EB] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#1E222B] shrink-0" strokeWidth={1.5} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What are you looking for? (SKUs, gauges, racks, dimensions)"
            className="w-full text-sm sm:text-base outline-none text-[#1E222B] placeholder:text-[#5C626E]"
          />
          <button
            onClick={onClose}
            className="h-9 w-9 inline-flex items-center justify-center rounded-[2px] hover:bg-[#F6F4EF] text-[#1E222B] cursor-pointer"
            aria-label="Close Search"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="px-6 py-4 bg-white border-b border-[#ECEEE2]">
          <p className="text-xs font-medium text-[#082462] mb-2.5">Top searches</p>
          <div className="flex flex-wrap items-center gap-2">
            {QUICK_TERMS.map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] bg-[#F6F4EF] border border-[#E1E5EB] text-xs font-medium text-[#1E222B] hover:border-[#082462] hover:text-[#082462] cursor-pointer whitespace-nowrap"
              >
                <Search className="w-3 h-3 text-[#5C626E]" />
                <span>{term}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-[#FAF8F5]">
          {results.map((prod) => (
            <Link
              key={prod.sku}
              to={`/product/${prod.slug}`}
              onClick={onClose}
              className="flex items-center gap-3.5 p-3 bg-white border border-[#E1E5EB] hover:border-[#082462] transition-colors group"
            >
              <img
                src={prod.image}
                alt={`${prod.sku} ${prod.name}`}
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                className="w-16 h-16 object-contain bg-[#F6F4EF] p-1 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-[#082462] font-medium">{prod.sku}</span>
                  <span className="text-[11px] text-[#5C626E] truncate">{prod.categoryLabel}</span>
                </div>
                <p className="text-[13px] font-medium text-[#1E222B] truncate group-hover:text-[#082462]">
                  {prod.name}
                </p>
                <p className="text-xs text-[#5C626E] truncate">{prod.dimensions}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#5C626E] group-hover:text-[#082462] shrink-0" strokeWidth={1.5} />
            </Link>
          ))}
          {results.length === 0 && (
            <div className="col-span-full py-10 text-center text-sm text-[#5C626E]">
              No matching model found. Try searching by gauge (16G, 20G), SS 316, or browse the catalog.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
