import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, MessageSquarePlus, Check, X } from 'lucide-react';
import { COMPANY } from '../../data/company';

interface Review {
  id: string;
  quote: string;
  author: string;
  rating: number;
  date: string;
}

const DEFAULT_TESTIMONIALS: Review[] = [
  {
    id: '1',
    quote:
      'Their 20G Jindal GI personal lockers and SS 316 canteen dining tables handle continuous three-shift industrial wear with zero corrosion in coastal humidity.',
    author: 'Plant Administration Lead · Gajuwaka',
    rating: 5,
    date: '2026-11-10',
  },
  {
    id: '2',
    quote:
      'Every classroom bench supplied to our campus features sturdy 16G galvanized frames and clean laser-perforated branding. Installation finished cleanly ahead of semester start.',
    author: 'Institutional Procurement Head · Visakhapatnam',
    rating: 5,
    date: '2026-11-28',
  },
  {
    id: '3',
    quote:
      'From custom laboratory work tables to bedside lockers with 304-grade SS tops, Venkatadri Industries delivered exact drawings on schedule with complete GST compliance.',
    author: 'Facility & Biomedical Manager · Andhra Pradesh',
    rating: 5,
    date: '2026-12-05',
  },
];

export const TestimonialsAndValues: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Review[]>(DEFAULT_TESTIMONIALS);
  const [activeIdx, setActiveIdx] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('vfurniture_user_reviews');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setTestimonials([...parsed, ...DEFAULT_TESTIMONIALS]);
          }
        }
      } catch (err) {
        console.error('Failed to load user reviews', err);
      }
    }
  }, []);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;

    const newRev: Review = {
      id: Date.now().toString(),
      quote: quote.trim(),
      author: role.trim() ? `${name.trim()} (${role.trim()})` : name.trim(),
      rating,
      date: new Date().toISOString().split('T')[0],
    };

    const updated = [newRev, ...testimonials];
    setTestimonials(updated);
    setActiveIdx(0);
    setSubmitted(true);

    if (typeof window !== 'undefined') {
      try {
        const userRevs = updated.filter(
          (t) => !DEFAULT_TESTIMONIALS.some((d) => d.id === t.id)
        );
        localStorage.setItem('vfurniture_user_reviews', JSON.stringify(userRevs));
      } catch (err) {
        console.error('Failed to save user review', err);
      }
    }

    setTimeout(() => {
      setIsModalOpen(false);
      setSubmitted(false);
      setName('');
      setRole('');
      setQuote('');
      setRating(5);
    }, 1800);
  };

  return (
    <section className="py-14 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-14">
        {/* Header & Write Review Action */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E1E5EB] pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#082462]">
              Client Feedback &amp; Verification
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#1E222B] mt-1">
              What Institutional Buyers Say
            </h2>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="h-10 px-5 rounded-[2px] bg-[#082462] hover:bg-[#061C4E] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" strokeWidth={1.75} />
            <span>Write a Review</span>
          </button>
        </div>

        {/* 3-Card Quote Carousel */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            {testimonials.slice(0, 3).map((t, idx) => {
              const isCenter = idx === activeIdx;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`text-center transition-all cursor-pointer ${
                    isCenter
                      ? 'bg-[#F6F4EF] p-8 sm:p-10 min-h-[260px] flex flex-col justify-center ring-1 ring-[#082462]'
                      : 'bg-white border border-[#D1D6DE] p-7 min-h-[210px] flex flex-col justify-center opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="flex justify-center gap-1 mb-2">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C29A53] text-[#C29A53]" />
                    ))}
                  </div>
                  <p
                    className={`leading-relaxed ${
                      isCenter
                        ? 'text-[#082462] text-base sm:text-lg font-medium'
                        : 'text-[#7A808B] text-sm'
                    }`}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p
                    className={`text-xs mt-4 ${
                      isCenter ? 'text-[#1E222B] font-medium' : 'text-[#7A808B]'
                    }`}
                  >
                    {t.author}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-8 max-w-3xl mx-auto h-[2px] bg-[#D8DCE3] overflow-hidden">
            <div
              className="h-full bg-[#082462] transition-all duration-300"
              style={{
                width: `${100 / Math.min(testimonials.length, 3)}%`,
                marginLeft: `${activeIdx * (100 / Math.min(testimonials.length, 3))}%`,
              }}
            />
          </div>
        </div>

        {/* Review Submission Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white max-w-md w-full rounded-[2px] border border-[#D1D6DE] p-6 sm:p-8 shadow-2xl relative animate-drawer-slide">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-[#5C626E] hover:text-[#1E222B] cursor-pointer"
                aria-label="Close review modal"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>

              {submitted ? (
                <div className="text-center py-6 space-y-3">
                  <div className="w-12 h-12 bg-[#16A34A] text-white rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-medium text-[#1E222B]">Thank You for Your Review!</h3>
                  <p className="text-xs text-[#5C626E]">
                    Your review has been published successfully and added to our site.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleAddReview} className="space-y-4">
                  <h3 className="text-lg font-medium text-[#1E222B]">Write a Product &amp; Service Review</h3>
                  <p className="text-xs text-[#5C626E]">
                    Share your experience with M/s. Venkatadri Industries furniture and service.
                  </p>

                  <div>
                    <label className="block text-xs font-medium text-[#5C626E] mb-1">Your Name *</label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. K. Rajesh"
                      className="w-full h-10 px-3 border border-[#D1D6DE] text-sm outline-none focus:border-[#082462]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#5C626E] mb-1">
                      Organization / Role (Optional)
                    </label>
                    <input
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. GITAM Procurement / Autonagar Plant Manager"
                      className="w-full h-10 px-3 border border-[#D1D6DE] text-sm outline-none focus:border-[#082462]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#5C626E] mb-1">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="p-1 cursor-pointer"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              star <= rating
                                ? 'fill-[#C29A53] text-[#C29A53]'
                                : 'text-[#D1D6DE]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#5C626E] mb-1">Your Review *</label>
                    <textarea
                      required
                      rows={3}
                      value={quote}
                      onChange={(e) => setQuote(e.target.value)}
                      placeholder="Share details about build quality, gauge, powder coating, or delivery..."
                      className="w-full p-3 border border-[#D1D6DE] text-sm outline-none focus:border-[#082462]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-11 bg-[#082462] hover:bg-[#061C4E] text-white font-semibold text-xs rounded-[2px] transition-colors cursor-pointer"
                  >
                    Submit &amp; Publish Review
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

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
