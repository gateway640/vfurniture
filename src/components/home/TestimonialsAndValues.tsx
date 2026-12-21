import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ExternalLink } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { GOOGLE_REVIEWS } from '../../data/googleReviews';

const INSTITUTIONAL_HIGHLIGHTS = [
  {
    id: 'inst-1',
    quote:
      '20G Jindal GI personal lockers and SS 316 canteen dining tables handle continuous three-shift industrial wear with reliable corrosion protection in coastal humidity.',
    author: 'Industrial Welfare & Canteen Feedback · Gajuwaka',
    rating: 5,
  },
  {
    id: 'inst-2',
    quote:
      'Classroom modesty benches feature sturdy 16G galvanized frames and clean laser-perforated institutional branding, delivered ahead of semester start.',
    author: 'Campus Procurement Feedback · Visakhapatnam',
    rating: 5,
  },
  {
    id: 'inst-3',
    quote:
      'Custom laboratory work tables and bedside lockers with SS 304 tops fabricated to drawing dimensions with GST-compliant documentation.',
    author: 'Healthcare & Lab Facility Feedback · Andhra Pradesh',
    rating: 5,
  },
];

const GoogleGMark: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.22 1.16-3.24 0-5.99-2.19-6.97-5.13H1.04v3.14C3.05 21.14 7.21 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.03 14.02A7.18 7.18 0 0 1 4.65 12c0-.7.13-1.38.38-2.02V6.84H1.04A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.04 5.16l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.86 1.04 6.84l3.99 3.14c.98-2.94 3.73-5.23 6.97-5.23Z"
    />
  </svg>
);

export const TestimonialsAndValues: React.FC = () => {
  const hasRealGoogleReviews = GOOGLE_REVIEWS.length > 0;
  const items = hasRealGoogleReviews
    ? GOOGLE_REVIEWS.map((r) => ({
        id: r.id,
        quote: r.text,
        author: r.reviewerContext ? `${r.reviewerName} · ${r.reviewerContext}` : r.reviewerName,
        rating: r.rating,
        dateLabel: r.relativeDate,
        isGoogle: true,
      }))
    : INSTITUTIONAL_HIGHLIGHTS.map((item) => ({
        ...item,
        dateLabel: 'Institutional Client Summary',
        isGoogle: false,
      }));

  const [activeIdx, setActiveIdx] = useState(Math.min(1, items.length - 1));

  return (
    <section className="py-14 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-14 lg:px-20 space-y-14">
        {/* Header & Direct Google Reviews Link */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E1E5EB] pb-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#082462]">
              <GoogleGMark />
              <span>
                {hasRealGoogleReviews
                  ? 'Verified Google Reviews · M/s. Venkatadri Industries'
                  : 'Google Business Profile & Client Feedback'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#1E222B] mt-1.5">
              {hasRealGoogleReviews ? 'What Our Customers Say on Google' : 'What Institutional Buyers Say'}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={COMPANY.address.googleMapsShareUrl}
              target="_blank"
              rel="noreferrer"
              className="h-10 px-5 rounded-[2px] bg-[#082462] hover:bg-[#061C4E] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <GoogleGMark />
              <span>Read &amp; Write a Google Review</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
            </a>
          </div>
        </div>

        {/* 3-Card Review Carousel */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            {items.slice(0, 3).map((t, idx) => {
              const isCenter = idx === activeIdx;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`text-center transition-all cursor-pointer ${
                    isCenter
                      ? 'bg-[#F6F4EF] p-8 sm:p-10 min-h-[260px] flex flex-col justify-center ring-1 ring-[#082462]'
                      : 'bg-white border border-[#D1D6DE] p-7 min-h-[210px] flex flex-col justify-center opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1 mb-2.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C29A53] text-[#C29A53]" />
                    ))}
                  </div>
                  <p
                    className={`leading-relaxed ${
                      isCenter
                        ? 'text-[#082462] text-base sm:text-lg font-medium'
                        : 'text-[#5C626E] text-sm'
                    }`}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p
                    className={`text-xs mt-4 ${
                      isCenter ? 'text-[#1E222B] font-semibold' : 'text-[#5C626E] font-medium'
                    }`}
                  >
                    {t.author}
                  </p>
                  {t.isGoogle && (
                    <span className="mt-2 inline-flex items-center justify-center gap-1.5 text-[11px] text-[#5C626E]">
                      <GoogleGMark />
                      <span>Posted on Google · {t.dateLabel}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-8 max-w-3xl mx-auto h-[2px] bg-[#D8DCE3] overflow-hidden">
            <div
              className="h-full bg-[#082462] transition-all duration-300"
              style={{
                width: `${100 / Math.min(items.length, 3)}%`,
                marginLeft: `${activeIdx * (100 / Math.min(items.length, 3))}%`,
              }}
            />
          </div>
        </div>

        {/* Clean 3-Pillar Engineering Value Strip */}
        <div className="bg-[#F6F4EF] border border-[#DCE0E6] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#082462]">
              Our Design Philosophy
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#1E222B] mt-1 leading-tight">
              Durability. Quality. Long life.
            </h2>
            <p className="text-xs sm:text-sm text-[#5C626E] mt-2 leading-relaxed">
              {COMPANY.motto} Every unit undergoes raw-material verification and chemical phosphating in Visakhapatnam.
            </p>
            <Link
              to="/about"
              className="mt-4 inline-block text-xs font-semibold text-[#1E222B] hover:text-[#082462] border-b border-[#1E222B] pb-0.5"
            >
              Read our story &amp; credentials
            </Link>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {COMPANY.coreValues.map((val) => (
              <div key={val.title} className="bg-white border border-[#DCE0E6] p-5">
                <h3 className="text-base font-medium text-[#1E222B]">{val.title}</h3>
                <span className="block w-6 h-[2px] bg-[#082462] mt-1 mb-2.5" />
                <p className="text-xs text-[#5C626E] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
