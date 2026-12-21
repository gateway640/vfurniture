import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    id: 'workspace',
    eyebrow: 'M/s. Venkatadri Industries · Visakhapatnam',
    title: 'Furniture engineered to last, built in steel.',
    subtitle:
      'Modular workstations, 20G steel storewells, campus classroom benches, and cleanroom lab systems precision-made at IDA Autonagar.',
    ctaPrimary: { label: 'Explore our collection', to: '/products' },
    ctaSecondary: { label: 'For Businesses', to: '/business' },
    image: '/images/hero/hero-office-workstation.jpg',
  },
  {
    id: 'education',
    eyebrow: 'Universities, Schools & Hostels',
    title: 'Campus benching & double-faced library stacks.',
    subtitle:
      'Deployed at GITAM, MVGR, Andhra University, IMU, Krishna University, and DIET with 16G prime galvanized steel frames.',
    ctaPrimary: { label: 'Explore Educational', to: '/category/educational' },
    ctaSecondary: { label: 'View our clients', to: '/clients' },
    image: '/images/products/mvgr-student-bench-real.jpg',
  },
  {
    id: 'machinery',
    eyebrow: 'Swiss Bystronic Laser & Japan Amada CNC',
    title: 'Zero-tolerance sheet metal & 40–60 μm powder finish.',
    subtitle:
      'Precision fiber laser slotting, multi-bend profiles, chemical phosphating, and custom turnkey execution across Andhra Pradesh.',
    ctaPrimary: { label: 'Explore our plant', to: '/machinery' },
    ctaSecondary: { label: 'Request quote', to: '/contact' },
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
    <section className="relative w-full min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] flex flex-col justify-between overflow-hidden bg-[#141A29]">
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
            className={`w-full h-full object-cover object-center transition-transform duration-[1400ms] ease-out ${
              idx === active ? 'scale-[1.02]' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101626]/85 via-[#101626]/50 to-transparent" />
        </div>
      ))}

      {/* Main Content Over Photo (Clean Left Alignment with clearance for Left Sticky Bar) */}
      <div className="relative z-20 flex-1 max-w-[1440px] w-full mx-auto pl-14 pr-5 sm:pl-18 sm:pr-8 lg:pl-20 lg:pr-12 pt-16 pb-20 sm:pt-24 sm:pb-24 flex items-center">
        <div key={slide.id} className="max-w-xl text-white animate-panel-enter">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#E5C17B] mb-3">
            {slide.eyebrow}
          </p>
          <h1 className="text-[34px] sm:text-[46px] lg:text-[54px] font-medium leading-[1.1] tracking-[-0.015em] text-white">
            {slide.title}
          </h1>
          <p className="text-[14px] sm:text-[16px] text-white/90 mt-4 leading-relaxed max-w-lg">
            {slide.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to={slide.ctaPrimary.to} className="h-12 px-8 text-[15px] btn-primary border border-[#E5C17B]/65">
              <span>{slide.ctaPrimary.label}</span>
            </Link>
            <Link to={slide.ctaSecondary.to} className="h-12 px-6 text-[14px] btn-ghost-dark">
              {slide.ctaSecondary.label}
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Interio Coral Pill Slider Indicator */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-6 lg:px-12 pb-6 flex items-center justify-between">
        <div className="w-16 hidden sm:block" />
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActive(idx)}
              aria-label={`Slide ${idx + 1}: ${s.eyebrow}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === active ? 'w-8 bg-[#C29A53]' : 'w-2 bg-white/80 hover:bg-white'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
            aria-label="Previous slide"
            className="w-9 h-9 bg-black/30 hover:bg-black/55 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
          </button>
          <button
            onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
            aria-label="Next slide"
            className="w-9 h-9 bg-black/30 hover:bg-black/55 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </section>
  );
};
