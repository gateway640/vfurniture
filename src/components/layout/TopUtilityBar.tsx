import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { useViewMode } from '../../context/ModeContext';

export const TopUtilityBar: React.FC = () => {
  const { mode, setMode } = useViewMode();
  const navigate = useNavigate();

  const handleModeSwitch = (nextMode: 'business' | 'home') => {
    setMode(nextMode);
    if (nextMode === 'business') {
      navigate('/business');
    } else {
      navigate('/category/residential');
    }
  };

  return (
    <div className="bg-[#1F1B16] text-[#EDE9E2] text-xs border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-9 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => handleModeSwitch('business')}
            className={`px-2.5 py-1 rounded-[4px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              mode === 'business'
                ? 'bg-white text-[#1F1B16]'
                : 'text-white/75 hover:text-white'
            }`}
          >
            For Businesses
          </button>
          <button
            onClick={() => handleModeSwitch('home')}
            className={`px-2.5 py-1 rounded-[4px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              mode === 'home'
                ? 'bg-white text-[#1F1B16]'
                : 'text-white/75 hover:text-white'
            }`}
          >
            For Homes
          </button>
          <span className="hidden xl:inline-block text-white/55 ml-3 pl-3 border-l border-white/15 font-mono text-[11px] whitespace-nowrap">
            GST {COMPANY.gstNo}
          </span>
        </div>

        <div className="flex items-center gap-5 shrink-0">
          <a
            href={COMPANY.address.googleMapsShareUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 text-white/75 hover:text-white whitespace-nowrap transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-white/60" strokeWidth={1.5} />
            <span>Autonagar, Visakhapatnam</span>
          </a>
          <Link to="/machinery" className="hidden lg:inline-block text-white/75 hover:text-white whitespace-nowrap transition-colors">
            Machinery
          </Link>
          <Link to="/clients" className="hidden lg:inline-block text-white/75 hover:text-white whitespace-nowrap transition-colors">
            Clients
          </Link>
          <Link to="/services" className="hidden sm:inline-block text-white/75 hover:text-white whitespace-nowrap transition-colors">
            Services
          </Link>
          <a
            href={`tel:${COMPANY.contacts[0].phoneRaw}`}
            className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#E8C57B] whitespace-nowrap tabular-nums transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-white/70" strokeWidth={1.5} />
            <span>+91 {COMPANY.contacts[0].phoneRaw}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
