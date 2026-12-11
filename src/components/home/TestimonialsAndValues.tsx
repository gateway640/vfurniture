import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ShieldCheck } from 'lucide-react';
import { COMPANY } from '../../data/company';

const TESTIMONIALS = [
  {
    quote:
      'Every classroom bench supplied to our campus features sturdy 16G galvanized frames and clean laser-perforated branding. Installation was completed cleanly before semester start.',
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
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 space-y-14">
        <div className="rounded-[18px] bg-[#F7F4EE] border border-[rgba(31,27,22,0.09)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#5E554A]">Our design philosophy</p>
            <h2 className="text-3xl sm:text-4xl font-medium text-[#1F1B16] mt-1.5 leading-tight tracking-[-0.015em]">
              Durability. Quality. Long life.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5E554A] mt-3 leading-relaxed">
              {COMPANY.motto} Every product leaves our 10,000 sq. ft. Autonagar plant after raw-material checks, chemical anti-corrosion treatment, and powder coat curing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/about" className="h-10 px-5 text-xs btn-navy">
                Our story & leadership
              </Link>
              <Link to="/machinery" className="h-10 px-5 text-xs btn-secondary">
                See our facility
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {COMPANY.coreValues.map((val, idx) => (
              <div
                key={val.title}
                className="bg-white rounded-[12px] border border-[rgba(31,27,22,0.09)] p-5"
              >
                <div className="w-8 h-8 rounded-[8px] bg-[#F7F4EE] text-[#0E2C68] flex items-center justify-center mb-3">
                  {idx === 0 ? <ShieldCheck className="w-4 h-4" strokeWidth={1.5} /> : <Award className="w-4 h-4" strokeWidth={1.5} />}
                </div>
                <h3 className="text-base font-medium text-[#1F1B16]">{val.title}</h3>
                <p className="text-xs text-[#5E554A] mt-1.5 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="max-w-xl mb-8">
            <p className="text-sm font-medium text-[#5E554A]">Client confidence</p>
            <h3 className="text-2xl sm:text-3xl font-medium text-[#1F1B16] mt-1 tracking-[-0.015em]">
              Built for real workspaces across sectors
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.org}
                className="rounded-[14px] border border-[rgba(31,27,22,0.09)] bg-[#F7F4EE] p-6 flex flex-col justify-between"
              >
                <p className="text-sm text-[#1F1B16] leading-relaxed">“{t.quote}”</p>
                <div className="mt-5 pt-4 border-t border-[rgba(31,27,22,0.08)]">
                  <p className="text-xs font-medium text-[#1F1B16]">{t.author}</p>
                  <p className="text-xs text-[#7B7266] mt-0.5">{t.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
