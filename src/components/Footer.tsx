import React from 'react';
import { BRAND } from '../data/cateringData';
import { MessageCircle, Instagram, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#080405] text-[#D8C7BC] border-t border-[#230910] pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1: Brand & Logo */}
          <div className="md:col-span-2 flex flex-col items-start space-y-3.5">
            <div className="flex items-center space-x-3">
              <img
                src="/logo.svg"
                alt="Logo Traiteur Délice Hajar"
                className="w-12 h-12 object-contain drop-shadow-md"
              />
              <div className="flex flex-col">
                <span className="font-brand text-xl font-bold tracking-[0.16em] text-[#FAF5EF]">
                  {BRAND.name}
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37]">
                  Traiteur Événementiel & Gastronomie Marocaine
                </span>
              </div>
            </div>

            <p className="text-xs text-[#A8988D] font-light max-w-md leading-relaxed">
              Traiteur Délice Hajar accompagne vos plus beaux événements avec une cuisine raffinée,
              un service soigné et une attention particulière à chaque détail.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-serif text-sm text-[#FAF5EF] uppercase tracking-wider mb-3">
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs text-[#A8988D]">
              <li>
                <a href="#accueil" className="hover:text-[#D4AF37] transition-colors">Accueil</a>
              </li>
              <li>
                <a href="#a-propos" className="hover:text-[#D4AF37] transition-colors">Maison Délice Hajar</a>
              </li>
              <li>
                <a href="#prestations" className="hover:text-[#D4AF37] transition-colors">Nos Prestations</a>
              </li>
              <li>
                <a href="#savoir-faire" className="hover:text-[#D4AF37] transition-colors">Notre Savoir-Faire</a>
              </li>
              <li>
                <a href="#galerie" className="hover:text-[#D4AF37] transition-colors">Galerie & Photos</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D4AF37] transition-colors">Contact & Rendez-vous</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div>
            <h4 className="font-serif text-sm text-[#FAF5EF] uppercase tracking-wider mb-3">
              Contact Direct
            </h4>
            <div className="space-y-2 text-xs text-[#A8988D]">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-[#E8D3B9] hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span className="font-semibold">{BRAND.phoneDisplay}</span>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-[#E8D3B9] hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#E1306C]" />
                <span>{BRAND.instagram}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-[#1F080E] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#8C7D73] gap-3">
          <p>© 2026 {BRAND.name} — Tous droits réservés.</p>
          <div className="flex items-center space-x-1">
            <span>Sublimé avec passion pour vos réceptions d’exception</span>
            <Heart className="w-3 h-3 text-[#72202E]" />
          </div>
        </div>

      </div>
    </footer>
  );
};
