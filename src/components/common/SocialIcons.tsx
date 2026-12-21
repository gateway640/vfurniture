import React from 'react';
import { Phone } from 'lucide-react';
import { COMPANY } from '../../data/company';

interface IconProps {
  className?: string;
}

export const YouTubeIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
    <path d="M23.498 6.186a2.994 2.994 0 0 0-2.107-2.117C19.532 3.57 12 3.57 12 3.57s-7.532 0-9.391.499A2.994 2.994 0 0 0 .502 6.186C0 8.055 0 12 0 12s0 3.945.502 5.814a2.994 2.994 0 0 0 2.107 2.117C4.468 20.43 12 20.43 12 20.43s7.532 0 9.391-.499a2.994 2.994 0 0 0 2.107-2.117C24 15.945 24 12 24 12s0-3.945-.502-5.814ZM9.6 15.568V8.432L15.818 12 9.6 15.568Z" />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
  </svg>
);

export const FacebookIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z" />
  </svg>
);

export const XTwitterIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
  </svg>
);

export const WhatsAppIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5.016l-1.406 5.156 5.281-1.391a9.928 9.928 0 0 0 4.75 1.219c5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.844 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.25-1.656-1.25-3.156 0-1.5.781-2.234 1.063-2.547.281-.312.609-.391.812-.391.203 0 .406.003.578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.312 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.812 2.016.953.297.141.5.219.578.344.078.125.078.734-.172 1.438Z" />
  </svg>
);

export interface SocialChannelConfig {
  id: string;
  label: string;
  subLabel: string;
  href: string;
  bgClass: string;
  hoverFooterClass: string;
  external: boolean;
  renderIcon: (className?: string) => React.ReactNode;
}

export const SOCIAL_CHANNELS: SocialChannelConfig[] = [
  {
    id: 'youtube',
    label: 'YouTube',
    subLabel: '@venkatadriindustries999',
    href: COMPANY.socials.youtubeUrl,
    bgClass: 'bg-[#FF0000] hover:bg-[#D90000]',
    hoverFooterClass: 'hover:border-[#FF0000] hover:bg-[#FF0000] hover:text-white',
    external: true,
    renderIcon: (cls) => <YouTubeIcon className={cls} />,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    subLabel: '@venkatadriindustries',
    href: COMPANY.socials.instagramUrl,
    bgClass:
      'bg-[linear-gradient(135deg,#F58529_0%,#DD2A7B_50%,#8134AF_100%)] hover:brightness-95',
    hoverFooterClass: 'hover:border-[#DD2A7B] hover:bg-[#DD2A7B] hover:text-white',
    external: true,
    renderIcon: (cls) => <InstagramIcon className={cls} />,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    subLabel: 'venkatadriindustries',
    href: COMPANY.socials.facebookUrl,
    bgClass: 'bg-[#1877F2] hover:bg-[#0E63D1]',
    hoverFooterClass: 'hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white',
    external: true,
    renderIcon: (cls) => <FacebookIcon className={cls} />,
  },
  {
    id: 'twitter',
    label: 'X (Twitter)',
    subLabel: '@venkatadri02',
    href: COMPANY.socials.twitterUrl,
    bgClass: 'bg-[#14171A] hover:bg-black',
    hoverFooterClass: 'hover:border-white hover:bg-black hover:text-white',
    external: true,
    renderIcon: (cls) => <XTwitterIcon className={cls} />,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    subLabel: 'B2B & institutional network',
    href: COMPANY.socials.linkedinUrl,
    bgClass: 'bg-[#0A66C2] hover:bg-[#085199]',
    hoverFooterClass: 'hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white',
    external: true,
    renderIcon: (cls) => <LinkedInIcon className={cls} />,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    subLabel: COMPANY.whatsappDisplay,
    href: `https://wa.me/${COMPANY.whatsappRaw}`,
    bgClass: 'bg-[#25D366] hover:bg-[#1DAA52]',
    hoverFooterClass: 'hover:border-[#25D366] hover:bg-[#25D366] hover:text-white',
    external: true,
    renderIcon: (cls) => <WhatsAppIcon className={cls} />,
  },
  {
    id: 'phone',
    label: 'Call Now',
    subLabel: COMPANY.contacts[0].phoneDisplay,
    href: `tel:${COMPANY.contacts[0].phoneRaw}`,
    bgClass: 'bg-[#082462] hover:bg-[#051845]',
    hoverFooterClass: 'hover:border-[#C29A53] hover:text-[#E5C17B]',
    external: false,
    renderIcon: (cls) => <Phone className={cls || 'w-5 h-5'} strokeWidth={2} />,
  },
];
