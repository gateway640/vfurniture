import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const SLIDES = [
  {
    id: 'workspace',
    eyebrow: 'M/s. Venkatadri Industries · Visakhapatnam',
    title: 'Steel & sheet-metal furniture, built for institutions.',
    subtitle:
      'Modular workstations, 20G steel storewells, campus desk-cum-benches, and cleanroom lab systems fabricated at our 10,000 sq. ft. Autonagar plant.',
    ctaPrimary: { label: 'Browse catalog', to: '/products' },
    ctaSecondary: { label: 'Request quote', to: '/contact' },
    image: '/images/hero/hero-office-workstation.jpg',
  },
  {
    id: 'education',
    eyebrow: 'University & school infrastructure',
    title: 'Campus benching & double-faced library stacks.',
    subtitle:
      'Deployed at GITAM, MVGR, Andhra University, IMU, Krishna University, DIET, and Visakha Valley School with 16G galvanized tubular frames.',
    ctaPrimary: { label: 'Educational range', to: '/category/educational' },
    ctaSecondary: { label: 'View clients', to: '/clients' },
    image: '/images/products/mvgr-student-bench-real.jpg',
  },
  {
    id: 'machinery',
    eyebrow: 'Swiss Bystronic laser & Japan Amada CNC',
    title: 'Zero-tolerance fabrication & powder coating.',
    subtitle:
      'Precision laser slotting, mandrel pipe bending, chemical anti-corrosion treatment, and 40–60 micron curing under one roof.',
    ctaPrimary: { label: 'Inspect machinery', to: '/machinery' },
    ctaSecondary: { label: 'Custom works', to: '/services' },
    image: '/images/products/lab-work-table.jpg',
  },
];

export const HeroSlider: React.FC = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[active];

  return (
    <section className="relative w-full min-h-[540px] sm:min-h-[580px] lg:min-h-[620px] flex flex-col justify-between overflow-hidden bg-[#171A21]">
      {/* Scene Images */}
      {SLIDES.map((s, idx) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-500 ${
            idx === active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={s.image}
            alt={`${s.title} — ${s.eyebrow}`}
            width={1600}
            height={900}
            loading={idx === 0 ? 'eager' : 'lazy'}
            fetchPriority={idx === 0 ? 'high' : 'auto'}
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1322]/90 via-[#0C1322]/65 to-[#0C1322]/25" />
        </div>
      ))}

      {/* Main Content Area (Leaves calm space above bottom slider bar at all viewports) */}
      <div className="relative z-20 flex-1 max-w-[1440px] w-full mx-auto px-4 lg:px-8 pt-14 pb-24 sm:pt-20 sm:pb-24 flex items-center">
        <div className="max-w-2xl text-white">
          <p className="text-sm font-medium text-[#E8C57B] mb-3">
            {slide.eyebrow}
          </p>
          <h1 className="text-[36px] sm:text-[48px] lg:text-[56px] font-medium leading-[1.08] tracking-[-0.02em]">
            {slide.title}
          </h1>
          <p className="text-[15px] sm:text-[17px] text-white/85 mt-4 leading-relaxed max-w-xl">
            {slide.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to={slide.ctaPrimary.to} className="h-11 px-6 text-[14px] btn-primary">
              <span>{slide.ctaPrimary.label}</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            </Link>
            <Link to={slide.ctaSecondary.to} className="h-11 px-6 text-[14px] btn-ghost-dark">
              {slide.ctaSecondary.label}
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Controls Bar (Dedicated row — never collides with hero CTAs) */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-4 lg:px-8 pb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActive(idx)}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-200 cursor-pointer ${
                idx === active ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/75'
              }`}
              aria-label={`Show slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActive((active - 1 + SLIDES.length) % SLIDES.length)}
            className="h-9 w-9 inline-flex items-center justify-center rounded-[8px] bg-white/12 hover:bg-white/25 text-white border border-white/20 transition-colors cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <button
            onClick={() => setActive((active + 1) % SLIDES.length)}
            className="h-9 w-9 inline-flex items-center justify-center rounded-[8px] bg-white/12 hover:bg-white/25 text-white border border-white/20 transition-colors cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>
  );
};
