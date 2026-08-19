import React, { useState, useEffect } from 'react';
import { BRAND } from '../data/cateringData';
import { Menu, X, Phone } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'À propos', href: '#a-propos' },
    { name: 'Prestations', href: '#prestations' },
    { name: 'Notre savoir-faire', href: '#savoir-faire' },
    { name: 'Galerie', href: '#galerie' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#100709]/95 backdrop-blur-md py-2.5 sm:py-3 border-b border-[#3B151F] shadow-2xl shadow-black/70'
          : 'bg-gradient-to-b from-[#0D0608]/95 via-[#0D0608]/70 to-transparent py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo with Royal Crest */}
        <a
          href="#accueil"
          id="navbar-brand-logo"
          className="group flex items-center space-x-3 focus:outline-none"
        >
          <img
            src="/logo.svg"
            alt="Logo Traiteur Délice Hajar"
            className="w-10 h-10 sm:w-11 sm:h-11 object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
          />
          <div className="flex flex-col items-start">
            <span className="font-brand text-lg sm:text-xl font-bold tracking-[0.18em] text-[#FAF4ED] group-hover:text-[#E8D3B9] transition-colors leading-tight">
              DÉLICE HAJAR
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-[#D4AF37] font-medium opacity-90">
              Traiteur Événementiel
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav id="desktop-nav-links" className="hidden lg:flex items-center space-x-7 xl:space-x-9">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[12px] xl:text-[13px] tracking-[0.14em] uppercase font-medium text-[#E0D5CC] hover:text-[#D4AF37] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Prominent, Clearly Displayed Phone Number ("tban msrha") */}
        <div className="hidden sm:flex items-center">
          <a
            href={`tel:${BRAND.rawPhone}`}
            id="navbar-phone-highlight"
            className="group flex items-center space-x-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#2C0E17] to-[#1E080E] border border-[#661E2E] hover:border-[#D4AF37] transition-all duration-300 shadow-md shadow-black/50"
          >
            <div className="w-6 h-6 rounded-full bg-[#D4AF37] flex items-center justify-center text-[#1A060B] group-hover:scale-110 transition-transform">
              <Phone className="w-3.5 h-3.5 fill-[#1A060B]" />
            </div>
            <span className="font-semibold text-sm tracking-[0.08em] text-[#FAF5EE] group-hover:text-[#D4AF37] transition-colors">
              {BRAND.phoneDisplay}
            </span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center space-x-2.5 lg:hidden">
          <a
            href={`tel:${BRAND.rawPhone}`}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#2A0E17] border border-[#591B29] text-[#FAF5EF] text-xs font-semibold"
            aria-label="Appeler"
          >
            <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="tracking-wide text-[11px]">{BRAND.phoneDisplay}</span>
          </a>

          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#E8D3B9] hover:text-white focus:outline-none rounded-lg bg-[#250F16]/80 border border-[#4A1E29]"
            aria-label="Ouvrir le menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer-overlay"
          className="lg:hidden fixed inset-x-0 top-[56px] bg-[#12080A]/98 backdrop-blur-xl border-b border-[#3D1822] shadow-2xl px-6 py-6 transition-all duration-300 max-h-[85vh] overflow-y-auto"
        >
          <div className="flex flex-col space-y-3.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-serif tracking-[0.08em] uppercase text-[#EDE2D8] hover:text-[#D4AF37] border-b border-[#2A1219] pb-2 transition-colors"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-2">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider"
              >
                <span>WhatsApp : {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
