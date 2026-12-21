import React, { useMemo, useState } from 'react';
import { MapPin, Phone, Mail, ShieldCheck, MessageCircle, ExternalLink, Check } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SOCIAL_CHANNELS } from '../components/common/SocialIcons';
import { useQuote } from '../context/QuoteContext';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { getStaticPageMeta } from '../lib/seo/metadata';
import { buildBreadcrumbSchema, buildFurnitureStoreSchema } from '../lib/seo/schemas';

type EnquiryType = 'bulk' | 'custom' | 'dealer' | 'service';

export const ContactPage: React.FC = () => {
  const { items } = useQuote();
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('bulk');
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Visakhapatnam');
  const [message, setMessage] = useState(() => {
    if (items.length === 0) return '';
    return (
      'Quote List Items:\n' +
      items
        .map((i) => `- [${i.product.sku}] ${i.product.name} (Qty: ${i.quantity}, Finish: ${i.selectedFinish})`)
        .join('\n')
    );
  });
  const [submitted, setSubmitted] = useState(false);

  const meta = getStaticPageMeta(
    '/contact',
    'Contact Venkatadri Industries — Autonagar, Visakhapatnam',
    'Request bulk institutional quotes & custom CAD fabrication at Plot 125, D Block, IDA Autonagar, Gajuwaka, Visakhapatnam. Call 8074062117 or WhatsApp 9393126969.'
  );
  const schemas = useMemo(
    () => [
      buildFurnitureStoreSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Contact & Quote Desk', path: '/contact' },
      ]),
    ],
    []
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappBody = `Hello Venkatadri Industries,\nEnquiry Type: ${enquiryType.toUpperCase()}\nName: ${fullName}\nOrganization: ${organization}\nPhone: ${phone}\nCity: ${city}\nDetails:\n${message}`;
  const whatsappLink = `https://wa.me/${COMPANY.whatsappRaw}?text=${encodeURIComponent(whatsappBody)}`;
  const emailLink = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `[vfurniture.in] ${enquiryType.toUpperCase()} Enquiry from ${organization || fullName}`
  )}&body=${encodeURIComponent(whatsappBody)}`;

  return (
    <div className="bg-[#F6F4EF] min-h-screen">
      <SeoHead
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
        ogType={meta.ogType}
        ogImage={meta.ogImage}
        schemas={schemas}
      />
      <section className="bg-[#1E222B] text-white py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-16 lg:px-20">
          <Breadcrumbs
            theme="dark"
            items={[{ name: 'Home', path: '/' }, { name: 'Contact & Quote Desk' }]}
            className="mb-4"
          />
          <h1 className="text-3xl sm:text-5xl font-medium mt-2 tracking-[-0.02em]">
            Contact {COMPANY.firmName}
          </h1>
          <p className="text-sm sm:text-base text-white/80 mt-2 max-w-2xl">
            Reach us for bulk institutional quotes, custom CAD fabrication, or showroom visits in Autonagar, Visakhapatnam.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-16 lg:px-20 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Company Details + Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-[2px] border border-[#D1D6DE] p-6 sm:p-7 space-y-5">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#1E222B]">{COMPANY.firmName}</h2>
            <div className="flex items-start gap-3 text-[15px] text-[#5C626E] leading-relaxed">
              <MapPin className="w-5 h-5 text-[#082462] shrink-0 mt-1" strokeWidth={1.65} />
              <div>
                <p className="font-medium text-[#1E222B]">{COMPANY.address.line1}</p>
                <p>{COMPANY.address.line2}</p>
                <a
                  href={COMPANY.address.googleMapsShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#082462] hover:underline mt-2.5"
                >
                  <span>Google Business Profile &amp; directions</span>
                  <ExternalLink className="w-4 h-4" strokeWidth={1.65} />
                </a>
              </div>
            </div>

            <div className="border-t border-[#D1D6DE] pt-5 space-y-3 text-base">
              {COMPANY.contacts.map((ct) => (
                <div key={ct.phoneRaw} className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#1E222B] text-base">{ct.name}</p>
                    {ct.role && <p className="text-sm text-[#5C626E]">{ct.role}</p>}
                  </div>
                  <a
                    href={`tel:${ct.phoneRaw}`}
                    className="h-10 px-3.5 rounded-[2px] bg-[#F6F4EF] text-sm font-medium text-[#1E222B] hover:bg-[#082462] hover:text-white inline-flex items-center gap-1.5 tabular-nums whitespace-nowrap transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" strokeWidth={1.65} />
                    <span>+91 {ct.phoneRaw}</span>
                  </a>
                </div>
              ))}
            </div>

            <div className="border-t border-[#D1D6DE] pt-5 text-[15px] space-y-2.5">
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#16A34A] shrink-0" strokeWidth={1.75} />
                <a
                  href={`https://wa.me/${COMPANY.whatsappRaw}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#1E222B] hover:text-[#082462] hover:underline"
                >
                  WhatsApp: {COMPANY.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <Mail className="w-4 h-4 text-[#082462] shrink-0" strokeWidth={1.75} />
                <a href={`mailto:${COMPANY.email}`} className="font-medium text-[#1E222B] hover:text-[#082462] hover:underline">
                  {COMPANY.email}
                </a>
                <span className="text-[#5C626E]">·</span>
                <a
                  href={COMPANY.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#082462] hover:underline"
                >
                  {COMPANY.domain}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[13.5px] text-[#5C626E]">
                <ShieldCheck className="w-4 h-4 text-[#082462] shrink-0" strokeWidth={1.65} />
                <span><strong className="font-bold text-[#1E222B]">GST {COMPANY.gstNo}</strong> · {COMPANY.workingHours}</span>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-2">
                {SOCIAL_CHANNELS.filter((c) => c.id !== 'phone' && c.id !== 'whatsapp').map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${item.label} — Venkatadri Industries`}
                    title={item.label}
                    className={`w-10 h-10 rounded-[2px] ${item.bgClass} text-white flex items-center justify-center transition-transform hover:scale-105`}
                  >
                    {item.renderIcon('w-5 h-5')}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[2px] border border-[#D1D6DE] overflow-hidden">
            <iframe
              title="Venkatadri Industries Autonagar Visakhapatnam Map"
              src="https://www.google.com/maps?q=Venkatadri+Industries+Plot+125+D+Block+Autonagar+Gajuwaka+Visakhapatnam+530012&output=embed"
              className="w-full h-72 border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Right Column: Enquiry Form Box */}
        <div className="lg:col-span-7 bg-white rounded-[2px] border border-[#D1D6DE] p-6 sm:p-9">
          <h2 className="text-2xl font-semibold text-[#1E222B] mb-5">What are you looking for?</h2>
          <div className="flex flex-wrap gap-2.5 mb-7">
            {[
              ['bulk', 'Bulk / Institutional quote'],
              ['custom', 'Custom sheet-metal / lab'],
              ['dealer', 'Dealer enquiry'],
              ['service', 'Service & powder coating'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setEnquiryType(key as EnquiryType)}
                className={`h-10 px-4 rounded-[2px] text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  enquiryType === key
                    ? 'bg-[#082462] text-white'
                    : 'bg-[#F6F4EF] text-[#1E222B] hover:bg-[#EAE4DA]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {submitted ? (
            <div className="rounded-[2px] bg-[#F6F4EF] border border-[#D1D6DE] p-7 space-y-4 text-center">
              <div className="w-11 h-11 rounded-full bg-[#16A34A] text-white mx-auto flex items-center justify-center">
                <Check className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <h3 className="text-2xl font-medium text-[#1E222B]">
                Quotation details ready to send
              </h3>
              <p className="text-base text-[#5C626E]">
                Send your requirement directly to us via WhatsApp or Email below.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="h-12 px-6 rounded-[2px] bg-[#16A34A] hover:bg-[#15803D] text-white text-[15px] font-semibold inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>Send on WhatsApp</span>
                </a>
                <a href={emailLink} className="h-12 px-6 text-[15px] btn-navy">
                  <Mail className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>Open email client</span>
                </a>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="text-sm font-medium text-[#1E222B] hover:underline pt-2 cursor-pointer"
              >
                Edit form details
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-[#1E222B] block mb-1.5">Full name *</label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-12 px-4 rounded-[2px] border border-[#D1D6DE] text-[15px] outline-none focus:border-[#082462]"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#1E222B] block mb-1.5">
                    Institution or company
                  </label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="College, hospital, office, or home"
                    className="w-full h-12 px-4 rounded-[2px] border border-[#D1D6DE] text-[15px] outline-none focus:border-[#082462]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-[#1E222B] block mb-1.5">Mobile number *</label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="w-full h-12 px-4 rounded-[2px] border border-[#D1D6DE] text-[15px] outline-none focus:border-[#082462]"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#1E222B] block mb-1.5">Email address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full h-12 px-4 rounded-[2px] border border-[#D1D6DE] text-[15px] outline-none focus:border-[#082462]"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#1E222B] block mb-1.5">Delivery city</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-12 px-4 rounded-[2px] border border-[#D1D6DE] text-[15px] outline-none focus:border-[#082462]"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-[#1E222B] block mb-1.5">
                  Product SKUs, quantities &amp; custom specs *
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share SKU codes (for example, 100x VEF 001 Student Benches, 20x VOF 001 Plain Almirahs) or custom sizes"
                  className="w-full p-4 rounded-[2px] border border-[#D1D6DE] text-[15px] outline-none focus:border-[#082462]"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button type="submit" className="h-12 px-7 text-[15px] font-semibold btn-primary cursor-pointer">
                  Prepare quotation
                </button>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="h-12 px-6 rounded-[2px] bg-[#16A34A] hover:bg-[#15803D] text-white text-[15px] font-semibold inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>Direct WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
