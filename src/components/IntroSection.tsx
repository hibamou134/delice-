import React from 'react';
import { UtensilsCrossed, Crown, ShieldCheck } from 'lucide-react';

export const IntroSection: React.FC = () => {
  return (
    <section
      id="a-propos"
      className="relative py-14 sm:py-18 bg-[#0F0B0C] border-t border-[#2A1017] overflow-hidden"
    >
      {/* Decorative ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-[#4D1320]/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header - Compact and Elegant */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-2.5">
            <span className="w-6 h-[1px] bg-[#D4AF37]/50" />
            <span>Maison Délice Hajar</span>
            <span className="w-6 h-[1px] bg-[#D4AF37]/50" />
          </div>

          <h2
            id="intro-main-title"
            className="font-serif text-2xl sm:text-4xl font-normal text-[#FAF5EE] tracking-tight leading-snug mb-3"
          >
            L’Excellence au Service <br className="hidden sm:inline" />
            <span className="italic text-[#E8D3B9]">de vos Moments Précieux</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#D2C3B7] font-light leading-relaxed max-w-2xl mx-auto">
            Traiteur Délice Hajar sublime vos réceptions à travers une cuisine marocaine d'exception,
            où la noblesse des traditions culinaires rencontre l'élégance contemporaine du service événementiel.
          </p>
        </div>

        {/* 3 Pillars Grid - Compact height */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* Pillar 1 */}
          <div
            id="pillar-authenticite"
            className="p-6 rounded-2xl bg-[#170B0E]/80 border border-[#3A141D] hover:border-[#D4AF37]/40 transition-all duration-300 shadow-lg shadow-black/40 flex flex-col"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4D1522] to-[#200A10] border border-[#7D2235]/40 flex items-center justify-center text-[#D4AF37] mb-4">
              <UtensilsCrossed className="w-4 h-4" />
            </div>
            <h3 className="font-serif text-lg text-[#FAF4ED] font-normal mb-2">
              Gastronomie Raffinée
            </h3>
            <p className="text-xs text-[#C8B8AB] font-light leading-relaxed">
              Une sélection d’ingrédients nobles, des épices authentiques et des recettes emblématiques
              façonnées avec une maîtrise culinaire exigeante.
            </p>
          </div>

          {/* Pillar 2 */}
          <div
            id="pillar-scenographie"
            className="p-6 rounded-2xl bg-[#170B0E]/80 border border-[#3A141D] hover:border-[#D4AF37]/40 transition-all duration-300 shadow-lg shadow-black/40 flex flex-col"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4D1522] to-[#200A10] border border-[#7D2235]/40 flex items-center justify-center text-[#D4AF37] mb-4">
              <Crown className="w-4 h-4" />
            </div>
            <h3 className="font-serif text-lg text-[#FAF4ED] font-normal mb-2">
              Art de la Table
            </h3>
            <p className="text-xs text-[#C8B8AB] font-light leading-relaxed">
              Des mises en scène harmonieuses, une vaisselle soignée et un dressage élégant
              qui confèrent à votre événement une atmosphère majestueuse.
            </p>
          </div>

          {/* Pillar 3 */}
          <div
            id="pillar-service"
            className="p-6 rounded-2xl bg-[#170B0E]/80 border border-[#3A141D] hover:border-[#D4AF37]/40 transition-all duration-300 shadow-lg shadow-black/40 flex flex-col"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4D1522] to-[#200A10] border border-[#7D2235]/40 flex items-center justify-center text-[#D4AF37] mb-4">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="font-serif text-lg text-[#FAF4ED] font-normal mb-2">
              Service Professionnel
            </h3>
            <p className="text-xs text-[#C8B8AB] font-light leading-relaxed">
              Une organisation rigoureuse, une équipe discrète et un engagement total
              pour que vous profitiez sereinement de chaque instant avec vos convives.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
