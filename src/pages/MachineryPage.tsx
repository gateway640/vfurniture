import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { MACHINERY, PROCESS_STEPS } from '../data/machinery';
import { COMPANY } from '../data/company';

export const MachineryPage: React.FC = () => {
  return (
    <div>
      <section className="bg-[#0E2C68] text-white py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8C57B]">
            10,000 Sq. Ft. Production Plant • IDA Autonagar, Visakhapatnam
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2 max-w-3xl">
            Our Premium CNC Machinery & Fabrication Line
          </h1>
          <p className="text-sm sm:text-lg text-white/85 mt-3 max-w-2xl leading-relaxed">
            Equipped with Swiss Bystronic laser cutting, Japanese Amada CNC bending, mandrel pipe bending, and an in-house electrostatic powder coating curing oven.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 space-y-8">
          {MACHINERY.map((m, idx) => (
            <div
              key={m.id}
              className={`rounded-2xl border border-[#E3DDD6] bg-[#FAF8F5] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="lg:col-span-5 bg-white p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#EAE1D5]">
                <img src={m.image} alt={m.name} className="max-h-72 w-full object-contain" />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#FF5D55]">
                  {m.origin} — {m.manufacturer}
                </span>
                <h2 className="text-2xl font-bold text-[#2F2B28]">{m.name}</h2>
                <p className="text-sm font-bold text-[#0E2C68]">{m.highlight}</p>
                <p className="text-sm text-[#5C554F] leading-relaxed">{m.capabilityNote}</p>
                <ul className="space-y-2 pt-2">
                  {m.specs.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs sm:text-sm text-[#4A4541]">
                      <CheckCircle2 className="w-4 h-4 text-[#0E2C68] shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6-Stage Manufacturing Workflow */}
      <section className="py-14 bg-[#F5F0EA] border-t border-[#E3DDD6]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5D55]">
              Quality Assurance Pipeline
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2F2B28] mt-1">
              From Prime Steel Coil to Installed Campus Furniture
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((st) => (
              <div key={st.step} className="bg-white rounded-2xl border border-[#E3DDD6] p-6">
                <span className="text-2xl font-extrabold text-[#0E2C68]/25">{st.step}</span>
                <h3 className="text-base font-bold text-[#2F2B28] mt-1">{st.title}</h3>
                <p className="text-xs sm:text-sm text-[#6B645E] mt-2 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/contact" className="px-7 py-3.5 text-sm font-bold inline-flex items-center gap-2 btn-interio-primary">
              <span>Schedule a Plant Visit at {COMPANY.address.line1}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
