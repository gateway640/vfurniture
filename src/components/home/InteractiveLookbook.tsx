import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, ArrowRight } from 'lucide-react';
import { LOOKBOOK_SCENES } from '../../data/lookbooks';
import { getProductBySlug } from '../../data/products';
import { useQuote } from '../../context/QuoteContext';
import { SectionHeader } from '../common/SectionHeader';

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
    <section className="py-16 lg:py-20 bg-[#F7F4EE]">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Room & campus installations"
          title="Designs for a better workspace"
          subtitle="Select a room or facility view and click any marker to inspect the corresponding Venkatadri SKU."
          ctaLabel="View full catalog"
          ctaTo="/products"
        />

        {/* Scene Switcher */}
        <div className="flex flex-wrap gap-2 mb-6">
          {LOOKBOOK_SCENES.map((sc, i) => (
            <button
              key={sc.id}
              onClick={() => handleSceneChange(i)}
              className={`h-9 px-3.5 rounded-[8px] text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                i === sceneIdx
                  ? 'bg-[#1F1B16] text-white'
                  : 'bg-white text-[#1F1B16] border border-[rgba(31,27,22,0.12)] hover:bg-[#EFE9DF]'
              }`}
            >
              {sc.title}
            </button>
          ))}
        </div>

        {/* Lookbook Canvas + Detail Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 relative rounded-[16px] overflow-hidden border border-[rgba(31,27,22,0.09)] bg-white min-h-[320px] sm:min-h-[440px]">
            <img
              src={scene.image}
              alt={`${scene.title} — ${scene.sector}`}
              width={900}
              height={540}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />

            {scene.pins.map((pin) => {
              const isSelected = pin.id === activePin.id;
              return (
                <button
                  key={pin.id}
                  onClick={() => setActivePinId(pin.id)}
                  style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center border-2 border-white shadow-md transition-[background-color,transform] duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#C93B32] text-white scale-110 z-20'
                      : 'bg-[#0E2C68] text-white hover:scale-105 z-10'
                  }`}
                  aria-label={pin.label}
                >
                  <Plus className={`w-4 h-4 transition-transform ${isSelected ? 'rotate-45' : ''}`} strokeWidth={1.75} />
                </button>
              );
            })}

            <div className="absolute bottom-4 left-5 right-5 text-white">
              <p className="text-xs font-medium text-[#E8C57B]">{scene.sector}</p>
              <h3 className="text-lg sm:text-xl font-medium mt-0.5">{scene.title}</h3>
              <p className="text-xs sm:text-sm text-white/80 max-w-xl mt-0.5">{scene.subtitle}</p>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white rounded-[16px] border border-[rgba(31,27,22,0.09)] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[rgba(31,27,22,0.08)]">
                <span className="text-xs font-medium text-[#5E554A]">Selected item</span>
                <span className="font-mono text-xs text-[#0E2C68] font-medium">{activePin.sku}</span>
              </div>

              {linkedProduct ? (
                <>
                  <div className="aspect-[6/5] my-4 bg-white rounded-[8px] border border-[rgba(31,27,22,0.08)] p-3 flex items-center justify-center">
                    <img
                      src={linkedProduct.image}
                      alt={`${linkedProduct.sku} ${linkedProduct.name}`}
                      width={320}
                      height={266}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <h4 className="text-lg font-medium text-[#1F1B16]">{linkedProduct.name}</h4>
                  <p className="text-sm text-[#5E554A] mt-1.5 leading-relaxed">
                    {linkedProduct.shortSpec}
                  </p>
                  <div className="mt-4 bg-[#F7F4EE] rounded-[10px] p-3.5 text-xs space-y-1.5 text-[#1F1B16]">
                    <p><span className="text-[#5E554A]">Dimensions:</span> {linkedProduct.dimensions}</p>
                    <p><span className="text-[#5E554A]">Spec:</span> {linkedProduct.gaugeSummary}</p>
                  </div>
                </>
              ) : (
                <div className="py-8">
                  <h4 className="text-lg font-medium">{activePin.label}</h4>
                  <p className="text-sm text-[#5E554A] mt-2">{activePin.summary}</p>
                </div>
              )}
            </div>

            {linkedProduct && (
              <div className="mt-6 space-y-2.5">
                <button
                  onClick={() => addItem(linkedProduct, 1)}
                  className="w-full h-11 px-4 text-sm btn-primary cursor-pointer"
                >
                  <Plus className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>Add to quote list</span>
                </button>
                <Link
                  to={`/product/${linkedProduct.slug}`}
                  className="w-full h-10 px-4 text-xs btn-secondary"
                >
                  <span>Full technical spec</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
