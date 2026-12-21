import React from 'react';
import { Phone } from 'lucide-react';
import { COMPANY } from '../../data/company';

interface StickyActionItem {
  id: string;
  label: string;
  subLabel: string;
  href: string;
  bgClass: string;
  external: boolean;
  icon: React.ReactNode;
}

export const StickyLeftActions: React.FC = () => {
  const actions: StickyActionItem[] = [
    {
      id: 'youtube',
      label: 'YouTube',
      subLabel: 'Watch factory & product videos',
      href: COMPANY.socials.youtubeUrl,
      bgClass: 'bg-[#FF0000] hover:bg-[#D90000]',
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 lg:w-7 lg:h-7 fill-current" aria-hidden="true">
          <path d="M23.498 6.186a2.994 2.994 0 0 0-2.107-2.117C19.532 3.57 12 3.57 12 3.57s-7.532 0-9.391.499A2.994 2.994 0 0 0 .502 6.186C0 8.055 0 12 0 12s0 3.945.502 5.814a2.994 2.994 0 0 0 2.107 2.117C4.468 20.43 12 20.43 12 20.43s7.532 0 9.391-.499a2.994 2.994 0 0 0 2.107-2.117C24 15.945 24 12 24 12s0-3.945-.502-5.814ZM9.6 15.568V8.432L15.818 12 9.6 15.568Z" />
        </svg>
      ),
    },
    {
      id: 'instagram',
      label: 'Instagram',
      subLabel: 'Follow showcase & custom builds',
      href: COMPANY.socials.instagramUrl,
      bgClass:
        'bg-[linear-gradient(135deg,#F58529_0%,#DD2A7B_50%,#8134AF_100%)] hover:brightness-95',
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 lg:w-7 lg:h-7 fill-current" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
        </svg>
      ),
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      subLabel: COMPANY.whatsappDisplay,
      href: `https://wa.me/${COMPANY.whatsappRaw}`,
      bgClass: 'bg-[#25D366] hover:bg-[#1DAA52]',
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 lg:w-7 lg:h-7 fill-current" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5.016l-1.406 5.156 5.281-1.391a9.928 9.928 0 0 0 4.75 1.219c5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.844 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.25-1.656-1.25-3.156 0-1.5.781-2.234 1.063-2.547.281-.312.609-.391.812-.391.203 0 .406.003.578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.312 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.812 2.016.953.297.141.5.219.578.344.078.125.078.734-.172 1.438Z" />
        </svg>
      ),
    },
    {
      id: 'phone',
      label: 'Call Now',
      subLabel: COMPANY.contacts[0].phoneDisplay,
      href: `tel:${COMPANY.contacts[0].phoneRaw}`,
      bgClass: 'bg-[#082462] hover:bg-[#051845]',
      external: false,
      icon: <Phone className="w-6 h-6 lg:w-[26px] lg:h-[26px]" strokeWidth={2} />,
    },
  ];

  return (
    <aside
      aria-label="Quick Contact & Social Channels"
      className="fixed left-0 bottom-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-40 flex flex-col shadow-[0_8px_24px_rgba(8,36,98,0.22)]"
    >
      {actions.map((item, idx) => (
        <a
          key={item.id}
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noreferrer' : undefined}
          aria-label={`${item.label} — ${item.subLabel}`}
          title={`${item.label}: ${item.subLabel}`}
          className={`group relative w-11 h-11 sm:w-13 sm:h-13 lg:w-14 lg:h-14 ${item.bgClass} text-white flex items-center justify-center transition-all duration-200 border-b border-white/20 last:border-b-0 ${
            idx === 0 ? 'rounded-tr-[5px]' : ''
          } ${idx === actions.length - 1 ? 'rounded-br-[5px]' : ''}`}
        >
          <span className="transition-transform duration-200 group-hover:scale-110 flex items-center justify-center">
            {item.icon}
          </span>
          <span className="pointer-events-none hidden lg:flex items-center whitespace-nowrap absolute left-full top-0 h-full px-3.5 bg-[#1E222B] text-white text-sm font-medium rounded-r-[5px] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 shadow-lg">
            <span>{item.label}</span>
            <span className="ml-1.5 text-white/70 font-normal">· {item.subLabel}</span>
          </span>
        </a>
      ))}
    </aside>
  );
};
