import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LOOKBOOK_SCENES } from '../../data/lookbooks';
import { getProductBySlug } from '../../data/products';
import { useQuote } from '../../context/QuoteContext';

export const InteractiveLookbook: React.FC = () => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activePinId, setActivePinId] = useState(LOOKBOOK_SCENES[0].pins[0].id);
  const { addItem } = useQuote();

  const scene = LOOKBOOK_SCENES[sceneIdx];
  const activePin = scene.pins.find((p) => p.id === activePinId) || scene.pins[0];
  const linkedProduct = getProductBySlug(activePin.sku.toLowerCase().replace(/\s+/g, '-'));

  const handleSceneChange = (idx: number) => {
    setSceneIdx(idx);
    setActivePinId(LOOKBOOK_SCENES[idx].pins[0].id);
  };

  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-[28px] sm:text-[34px] font-medium text-[#1E222B] tracking-[-0.015em]">
              Shop by space &amp; installation
            </h2>
            <p className="text-sm text-[#5C626E] mt-1">
              Click any hotspot marker on the installation preview to inspect the exact Venkatadri SKU.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {LOOKBOOK_SCENES.map((sc, i) => (
              <button
                key={sc.id}
                onClick={() => handleSceneChange(i)}
                className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  i === sceneIdx
                    ? 'bg-[#1E222B] text-white border-[#1E222B]'
                    : 'bg-white text-[#1E222B] border-[#D1D6DE] hover:border-[#082462]'
                }`}
              >
                {sc.title}
              </button>
            ))}
          </div>
        </div>

        {/* Full-Width Interio Edge-to-Edge Lookbook Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-9 relative overflow-hidden bg-[#F6F4EF] min-h-[340px] sm:min-h-[460px]">
            <img
              src={scene.image}
              alt={`${scene.title} — ${scene.sector}`}
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />

            {/* White-Ringed Interio Center-Dot Markers */}
            {scene.pins.map((pin) => {
              const isSelected = pin.id === activePin.id;
              return (
                <button
                  key={pin.id}
                  onClick={() => setActivePinId(pin.id)}
                  style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#C29A53] bg-[#082462]/85 scale-120 z-20'
                      : 'border-white bg-black/35 hover:scale-115 animate-hotspot-pulse z-10'
                  }`}
                  aria-label={pin.label}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isSelected ? 'bg-[#E5C17B]' : 'bg-white'
                    }`}
                  />
                </button>
              );
            })}

            {/* Bottom Caption + Crisp Interio Box CTA matching Screenshot 06 */}
            <div className="absolute bottom-5 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
              <div>
                <p className="text-xs text-white/80 font-medium">{scene.sector}</p>
                <h3 className="text-xl sm:text-2xl font-medium mt-0.5">{scene.title}</h3>
              </div>
              <Link
                to="/products"
                className="bg-white text-[#1E222B] hover:bg-[#082462] hover:text-white px-5 py-2.5 text-xs font-medium border border-[#D1D6DE] transition-colors self-start sm:self-auto whitespace-nowrap"
              >
                View all products
              </Link>
            </div>
          </div>

          {/* Linked Pin Inspector Panel */}
          <div
            key={activePin.id}
            className="lg:col-span-3 bg-[#F6F4EF] border border-[#E1E5EB] p-5 flex flex-col justify-between animate-panel-enter"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#D1D6DE] pb-2.5">
                <span className="text-xs font-medium text-[#5C626E]">Pinned Specification</span>
                <span className="font-mono text-xs text-[#082462] font-medium">{activePin.sku}</span>
              </div>

              {linkedProduct ? (
                <>
                  <div className="aspect-square my-4 bg-white p-3 flex items-center justify-center">
                    <img
                      src={linkedProduct.image}
                      alt={`${linkedProduct.sku} ${linkedProduct.name}`}
                      width={260}
                      height={260}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <h4 className="text-[15px] font-medium text-[#1E222B]">{linkedProduct.name}</h4>
                  <p className="text-xs text-[#5C626E] mt-1">{linkedProduct.gaugeSummary}</p>
                  <p className="text-xs text-[#5C626E] mt-1.5 leading-relaxed line-clamp-3">
                    {linkedProduct.shortSpec}
                  </p>
                </>
              ) : (
                <div className="py-8">
                  <h4 className="text-[15px] font-medium text-[#1E222B]">{activePin.label}</h4>
                  <p className="text-xs text-[#5C626E] mt-2 leading-relaxed">{activePin.summary}</p>
                </div>
              )}
            </div>

            <div className="mt-5 space-y-2">
              {linkedProduct ? (
                <>
                  <button
                    type="button"
                    onClick={() => addItem(linkedProduct, 1)}
                    className="w-full h-10 text-xs btn-primary cursor-pointer"
                  >
                    Add to quote list
                  </button>
                  <Link
                    to={`/product/${linkedProduct.slug}`}
                    className="w-full h-10 text-xs btn-secondary"
                  >
                    View specifications
                  </Link>
                </>
              ) : (
                <Link to="/contact" className="w-full h-10 text-xs btn-primary">
                  Request custom quote
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Thin Bottom Progress Track */}
        <div className="mt-8 max-w-3xl mx-auto h-[2px] bg-[#D8DCE3] overflow-hidden">
          <div
            className="h-full bg-[#082462] transition-all duration-300"
            style={{
              width: `${100 / LOOKBOOK_SCENES.length}%`,
              marginLeft: `${(sceneIdx * 100) / LOOKBOOK_SCENES.length}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
};
