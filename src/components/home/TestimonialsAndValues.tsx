import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../../data/company';

const TESTIMONIALS = [
  {
    quote:
      'Their 20G Jindal GI personal lockers and SS 316 canteen dining tables handle continuous three-shift industrial wear with zero corrosion in coastal humidity.',
    author: 'Plant Administration Lead · Gajuwaka',
  },
  {
    quote:
      'Every classroom bench supplied to our campus features sturdy 16G galvanized frames and clean laser-perforated branding. Installation finished cleanly ahead of semester start.',
    author: 'Institutional Procurement Head · Visakhapatnam',
  },
  {
    quote:
      'From custom laboratory work tables to bedside lockers with 304-grade SS tops, Venkatadri Industries delivered exact drawings on schedule with complete GST compliance.',
    author: 'Facility & Biomedical Manager · Andhra Pradesh',
  },
];

export const TestimonialsAndValues: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(1);

  return (
    <section className="py-14 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-14">
        {/* Exact Interio 3-Card Center-Highlighted Coral Quote Carousel */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            {TESTIMONIALS.map((t, idx) => {
              const isCenter = idx === activeIdx;
              return (
                <button
                  key={t.author}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`text-center transition-all cursor-pointer ${
                    isCenter
                      ? 'bg-[#F6F2EC] p-8 sm:p-10 min-h-[260px] flex flex-col justify-center'
                      : 'bg-white border border-[#D8D1C7] p-7 min-h-[210px] flex flex-col justify-center opacity-75 hover:opacity-100'
                  }`}
                >
                  <div
                    className="text-4xl font-serif leading-none mb-2 text-[#DFD7CE] select-none"
                    aria-hidden="true"
                  >
                    &ldquo;&rdquo;
                  </div>
                  <p
                    className={`leading-relaxed ${
                      isCenter
                        ? 'text-[#FF5D55] text-base sm:text-lg font-medium'
                        : 'text-[#9B948D] text-sm'
                    }`}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p
                    className={`text-xs mt-5 ${
                      isCenter ? 'text-[#4A4541] font-medium' : 'text-[#9B948D]'
                    }`}
                  >
                    {t.author}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-8 max-w-3xl mx-auto h-[2px] bg-[#DFD8CE] overflow-hidden">
            <div
              className="h-full bg-[#FF5D55] transition-all duration-300"
              style={{
                width: '33.33%',
                marginLeft: `${activeIdx * 33.33}%`,
              }}
            />
          </div>
        </div>

        {/* Clean 3-Pillar Engineering Value Strip */}
        <div className="bg-[#F6F2EC] border border-[#E2DDD4] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF5D55]">
              Our Design Philosophy
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#4A4541] mt-1 leading-tight">
              Durability. Quality. Long life.
            </h2>
            <p className="text-xs sm:text-sm text-[#78716A] mt-2 leading-relaxed">
              {COMPANY.motto} Every unit undergoes raw-material verification and chemical phosphating in Visakhapatnam.
            </p>
            <Link
              to="/about"
              className="mt-4 inline-block text-xs font-semibold text-[#4A4541] hover:text-[#FF5D55] border-b border-[#4A4541] pb-0.5"
            >
              Read our story &amp; credentials
            </Link>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {COMPANY.coreValues.map((val) => (
              <div key={val.title} className="bg-white border border-[#E2DDD4] p-5">
                <h3 className="text-base font-medium text-[#4A4541]">{val.title}</h3>
                <span className="block w-6 h-[2px] bg-[#FF5D55] mt-1 mb-2.5" />
                <p className="text-xs text-[#78716A] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
