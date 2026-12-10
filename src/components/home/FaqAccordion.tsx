import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../../data/company';
import { SectionHeader } from '../common/SectionHeader';

export const FaqAccordion: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-14 lg:py-20 bg-[#FAF8F5]">
      <div className="max-w-4xl mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Support & Tender Information"
          title="How Can We Assist You?"
          subtitle="Frequently asked questions on sheet gauges, customization, powder coating microns, GST invoicing, and pan-India institutional delivery."
          align="center"
        />

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-xl border border-[#E3DDD6] overflow-hidden"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#2F2B28]">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0E2C68] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-[#5C554F] leading-relaxed border-t border-[#F2EDE7]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
