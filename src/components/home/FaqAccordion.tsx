import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../../data/company';

export const FaqAccordion: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="faq" className="py-12 lg:py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        {/* Exact Interio Hairline Row Layout ("How can we assist you?" + "View all") */}
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="text-[28px] sm:text-[34px] font-medium text-[#1E222B] tracking-[-0.015em]">
            How can we assist you?
          </h2>
          <Link
            to="/services"
            className="text-[14px] font-medium text-[#1E222B] hover:text-[#082462] border-b border-[#1E222B] hover:border-[#082462] pb-0.5 whitespace-nowrap"
          >
            View all
          </Link>
        </div>

        <div className="border-t border-b border-[#D1D6DE] divide-y divide-[#D1D6DE]">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className={`bg-white transition-colors duration-200 ${isOpen ? 'bg-[#FAF8F5]' : ''}`}>
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full py-5 px-3 text-left flex items-center justify-between gap-4 cursor-pointer group"
                >
                  <span
                    className={`text-[15px] font-medium transition-colors duration-200 ${
                      isOpen ? 'text-[#082462]' : 'text-[#1E222B] group-hover:text-[#082462]'
                    }`}
                  >
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5C626E] shrink-0 transition-transform duration-250 ${
                      isOpen ? 'rotate-180 text-[#082462]' : ''
                    }`}
                    strokeWidth={1.6}
                  />
                </button>
                {isOpen && (
                  <div className="px-3 pb-5 text-sm text-[#5C626E] leading-relaxed max-w-4xl animate-panel-enter">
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
