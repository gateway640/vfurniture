import React from 'react';
import { SOCIAL_CHANNELS } from '../common/SocialIcons';

export const StickyLeftActions: React.FC = () => {
  return (
    <aside
      aria-label="Quick Contact & Social Channels"
      className="fixed left-0 bottom-3 sm:bottom-auto sm:top-[55%] sm:-translate-y-1/2 z-40 flex flex-col shadow-[0_8px_24px_rgba(8,36,98,0.22)]"
    >
      {SOCIAL_CHANNELS.map((item, idx) => (
        <a
          key={item.id}
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noreferrer' : undefined}
          aria-label={`${item.label} — ${item.subLabel}`}
          title={`${item.label}: ${item.subLabel}`}
          className={`group relative w-10 h-9 sm:w-11 sm:h-11 lg:w-13 lg:h-11 ${item.bgClass} text-white flex items-center justify-center transition-all duration-200 border-b border-white/20 last:border-b-0 ${
            idx === 0 ? 'rounded-tr-[5px]' : ''
          } ${idx === SOCIAL_CHANNELS.length - 1 ? 'rounded-br-[5px]' : ''}`}
        >
          <span className="transition-transform duration-200 group-hover:scale-110 flex items-center justify-center">
            {item.renderIcon('w-5 h-5 lg:w-[22px] lg:h-[22px]')}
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
