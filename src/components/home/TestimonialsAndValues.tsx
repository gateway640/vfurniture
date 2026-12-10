import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ShieldCheck, Quote } from 'lucide-react';
import { COMPANY } from '../../data/company';

const TESTIMONIALS = [
  {
    quote:
      'Every classroom bench supplied to our campus features sturdy 16G galvanized frames and clean laser-perforated branding. Installation was completed neatly before semester start.',
    author: 'Institutional Procurement Head',
    org: 'Engineering Campus — Visakhapatnam Region',
  },
  {
    quote:
      'Their 20G Jindal GI personal lockers and SS 316 canteen dining tables handle continuous three-shift industrial wear with zero corrosion in coastal humidity.',
    author: 'Plant Administration Lead',
    org: 'Industrial Manufacturing Facility — Gajuwaka',
  },
  {
    quote:
      'From custom laboratory work tables to bedside lockers with 304-grade SS tops, Venkatadri Industries delivered exact drawings on schedule with complete GST compliance.',
    author: 'Facility & Biomedical Manager',
    org: 'Medical & Pharma Complex — Andhra Pradesh',
  },
];

export const TestimonialsAndValues: React.FC = () => {
  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 space-y-14">
        {/* Core Design Philosophy Banner (Interio "Our Design Philosophy" equivalent) */}
        <div className="rounded-3xl bg-[#F5F0EA] border border-[#E3DDD6] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5D55]">
              Our Design Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2F2B28] mt-2 leading-tight">
              Durability. Quality. Long Life.
            </h2>
            <p className="text-sm sm:text-base text-[#5C554F] mt-3 leading-relaxed">
              {COMPANY.motto} Every product leaves our 10,000 sq. ft. Autonagar plant after raw-material verification, chemical anti-corrosion treatment, and powder coat curing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/about" className="px-6 py-3 text-xs font-bold btn-interio-navy">
                Our Story & Leadership
              </Link>
              <Link to="/machinery" className="px-6 py-3 text-xs font-bold btn-interio-outline">
                See Our Facility
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {COMPANY.coreValues.map((val, idx) => (
              <div
                key={val.title}
                className="bg-white rounded-2xl border border-[#E3DDD6] p-5 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0E2C68]/10 text-[#0E2C68] mb-3">
                    {idx === 0 ? <ShieldCheck className="w-5 h-5" /> : <Award className="w-5 h-5" />}
                  </span>
                  <h3 className="text-base font-bold text-[#2F2B28]">{val.title}</h3>
                  <p className="text-xs text-[#6B645E] mt-2 leading-relaxed">{val.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Voices */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5D55]">
              Client Confidence
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#2F2B28] mt-1">
              Built for Real Workspaces Across Sectors
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.org}
                className="rounded-2xl border border-[#E3DDD6] bg-[#FAF8F5] p-6 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-7 h-7 text-[#0E2C68]/30 mb-3" />
                  <p className="text-sm text-[#4A4541] leading-relaxed">“{t.quote}”</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E3DDD6]">
                  <p className="text-xs font-bold text-[#2F2B28]">{t.author}</p>
                  <p className="text-[11px] text-[#78716A]">{t.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
