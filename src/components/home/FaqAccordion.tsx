import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../../data/company';
import { SectionHeader } from '../common/SectionHeader';

export const FaqAccordion: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 lg:py-20 bg-[#F7F4EE]">
      <div className="max-w-4xl mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Support & tenders"
          title="How can we assist you?"
          subtitle="Common questions regarding sheet gauges, custom sizing, powder coating microns, GST invoicing, and delivery."
          align="center"
        />

        <div className="space-y-2.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-[12px] border border-[rgba(31,27,22,0.09)] overflow-hidden"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-medium text-[#1F1B16]">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5E554A] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-1 text-sm text-[#5E554A] leading-relaxed border-t border-[rgba(31,27,22,0.08)]">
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
