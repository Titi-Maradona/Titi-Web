import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_COPY } from '../data/portfolioData';

export type NavSectionId = 'home' | 'servicios' | 'proyectos' | 'contacto';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

const NAV_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isDarkSection = activeSection === 'proyectos';

  const handleLinkClick = (id: NavSectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDarkSection
            ? 'bg-[#141414]/90 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.28)]'
            : 'bg-[#ece8e1]/90 backdrop-blur-md border-b border-black/10 shadow-[0_6px_24px_rgba(20,20,20,0.06)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className={`text-2xl sm:text-[26px] font-extrabold tracking-[-0.05em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c92228] ${
            isDarkSection && scrolled ? 'text-white' : 'text-[#141414]'
          }`}
          aria-label="CARVER — Ir al inicio"
        >
          {PORTFOLIO_COPY.brand}
        </a>

        {/* Zone 2: Navigation Links with brush underline */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                data-active={isActive}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`nav-brush-link text-[15px] font-medium whitespace-nowrap shrink-0 py-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c92228] ${
                  isActive
                    ? isDarkSection
                      ? 'text-[#ff6633] font-semibold'
                      : 'text-[#c92228] font-semibold'
                    : isDarkSection && scrolled
                      ? 'text-neutral-200 hover:text-white'
                      : 'text-[#1c1b18] hover:text-[#c92228]'
                }`}
              >
                {link.label}
                <svg
                  viewBox="0 0 120 10"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="brush-stroke"
                >
                  <path
                    d="M2,6.5 C26,3 54,8.5 84,4.2 C100,2.2 112,5.5 118,4.8"
                    fill="none"
                    stroke={isDarkSection ? '#ff6633' : '#c92228'}
                    strokeWidth="3.4"
                    strokeLinecap="round"
                  />
                </svg>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contacto');
            }}
            className={`hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide rounded-lg whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c92228] ${
              isDarkSection && scrolled
                ? 'bg-[#ff6633] text-[#121212] hover:bg-[#ff7a4d]'
                : 'bg-[#141414] text-white hover:bg-[#c92228]'
            }`}
          >
            Hablemos
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c92228] ${
              isDarkSection && scrolled
                ? 'text-white hover:bg-white/10'
                : 'text-[#141414] hover:bg-black/5'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-5 py-4 space-y-2 ${
            isDarkSection && scrolled
              ? 'bg-[#141414]/95 border-white/10 text-white'
              : 'bg-[#ece8e1]/95 border-black/10 text-[#141414]'
          } backdrop-blur-md`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`block py-2.5 px-3 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? isDarkSection
                      ? 'bg-white/10 text-[#ff6633]'
                      : 'bg-black/5 text-[#c92228]'
                    : 'hover:bg-black/5'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};
