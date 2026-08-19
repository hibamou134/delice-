import React from 'react';
import { BRAND } from '../data/cateringData';
import { MessageCircle, Instagram, Sparkles, Phone, Clock, ShieldCheck, Heart } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 bg-[#0F0B0C] border-t border-[#230910] overflow-hidden"
    >
      {/* Decorative subtle background light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#4E1321]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Contact Direct & Rendez-vous</span>
          </div>

          <h2
            id="contact-title"
            className="font-serif text-3xl sm:text-5xl font-normal text-[#FAF5EF] tracking-tight leading-tight mb-4"
          >
            Votre Événement <br />
            <span className="italic text-[#E8D3B9]">Mérite l’Exception</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#C8B8AB] font-light leading-relaxed max-w-2xl mx-auto">
            Confiez-nous vos souhaits et la date de votre célébration. Nous vous accompagnons directement
            par message ou téléphone pour concevoir ensemble la réception idéale.
          </p>
        </div>

        {/* Direct Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12">
          
          {/* 1. WhatsApp Card */}
          <a
            href={BRAND.whatsappAppointmentUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="contact-card-whatsapp"
            className="group p-7 rounded-3xl bg-gradient-to-b from-[#18090D] to-[#120508] border border-[#481622] hover:border-[#25D366]/70 shadow-2xl transition-all duration-300 flex flex-col items-center text-center hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#193B27] border border-[#25D366]/40 flex items-center justify-center text-[#25D366] mb-5 shadow-lg group-hover:scale-110 transition-transform">
              <MessageCircle className="w-7 h-7" />
            </div>

            <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-medium mb-1">
              Prise de Rendez-vous Rapide
            </span>

            <h3 className="font-serif text-2xl text-[#FAF5EF] font-normal mb-1">
              WhatsApp Direct
            </h3>

            <p className="text-base font-semibold text-[#25D366] tracking-wider mb-4">
              {BRAND.phoneDisplay}
            </p>

            <span className="w-full py-3 rounded-xl bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2 group-hover:bg-[#22c35e] transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span>Échanger sur WhatsApp</span>
            </span>
          </a>

          {/* 2. Instagram & Social Card */}
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="contact-card-instagram"
            className="group p-7 rounded-3xl bg-gradient-to-b from-[#18090D] to-[#120508] border border-[#481622] hover:border-[#E1306C]/70 shadow-2xl transition-all duration-300 flex flex-col items-center text-center hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#3E1120] border border-[#E1306C]/40 flex items-center justify-center text-[#E1306C] mb-5 shadow-lg group-hover:scale-110 transition-transform">
              <Instagram className="w-7 h-7" />
            </div>

            <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-medium mb-1">
              Galerie & Stories en Direct
            </span>

            <h3 className="font-serif text-2xl text-[#FAF5EF] font-normal mb-1">
              Instagram Officiel
            </h3>

            <p className="text-base font-semibold text-[#E8D3B9] tracking-wider mb-4">
              {BRAND.instagram}
            </p>

            <span className="w-full py-3 rounded-xl bg-[#3D1420] hover:bg-[#521C2B] border border-[#E1306C]/50 text-[#FAF5EF] text-xs font-semibold uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2 transition-colors">
              <Instagram className="w-4 h-4 text-[#E1306C]" />
              <span>Suivre nos créations</span>
            </span>
          </a>

        </div>

        {/* Telephone Call Bar */}
        <div className="p-5 rounded-2xl bg-[#14060A]/80 border border-[#33111A] max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-left">
            <div className="w-9 h-9 rounded-xl bg-[#2E0E17] flex items-center justify-center text-[#D4AF37] shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#A8988D] block">
                Ligne directe
              </span>
              <span className="text-sm font-semibold text-[#FAF5EF]">
                {BRAND.phoneDisplay}
              </span>
            </div>
          </div>

          <a
            href={`tel:${BRAND.rawPhone}`}
            className="px-5 py-2.5 rounded-xl bg-[#2B0E17] hover:bg-[#3D1421] border border-[#D4AF37]/40 text-[#E8D3B9] hover:text-white text-xs font-medium uppercase tracking-wider transition-colors"
          >
            Appeler maintenant
          </a>
        </div>

        {/* Reassurance notes */}
        <div className="mt-10 pt-6 border-t border-[#230910] flex flex-wrap items-center justify-center gap-6 text-xs text-[#A8988D]">
          <div className="flex items-center space-x-2">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Réponse rapide sous 24h</span>
          </div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Prestations sur mesure garanties</span>
          </div>
          <div className="flex items-center space-x-2">
            <Heart className="w-3.5 h-3.5 text-[#72202E]" />
            <span>Écoute & conseil personnalisé</span>
          </div>
        </div>

      </div>
    </section>
  );
};
