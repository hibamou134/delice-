import React from 'react';
import { BRAND, IMAGES } from '../data/cateringData';
import { MessageCircle, ArrowRight, Sparkles, ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section
      id="accueil"
      className="relative min-h-[92vh] sm:min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#080405] pt-24 pb-14"
    >
      {/* Background Image: Strictly empty luxury Moroccan wedding venue with candelabras and roses, NO humans */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={IMAGES.hero}
          alt="Salle de réception marocaine prestigieuse sans personne"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 animate-subtle-float brightness-[0.45] contrast-[1.1]"
        />

        {/* Luxury Multi-layer Vignette & Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0B0C] via-[#16060A]/70 to-[#0A0406]/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#2D0A14]/30 to-[#0F0B0C]/90" />
      </div>

      {/* Subtle Moroccan geometric backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Brand Pill Badge */}
        <div
          id="hero-badge-pill"
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#240A12]/90 border border-[#D4AF37]/45 shadow-lg backdrop-blur-md mb-6 transition-all duration-300"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="text-xs uppercase tracking-[0.22em] text-[#EAD8C7] font-medium">
            Service Traiteur d’Exception & Mariages
          </span>
        </div>

        {/* Main Headline */}
        <h1
          id="hero-main-title"
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-[#FAF5EF] leading-[1.08] mb-6 max-w-4xl text-balance"
        >
          L’Art de Recevoir, <br />
          <span className="italic font-light text-champagne-gradient">
            Le Goût de l’Exception
          </span>
        </h1>

        {/* Subheadline */}
        <p
          id="hero-subheadline-text"
          className="text-base sm:text-lg md:text-xl text-[#D9CBC0] font-light leading-relaxed max-w-2xl mb-9 text-pretty"
        >
          {BRAND.subheadline}
        </p>

        {/* Action CTAs */}
        <div
          id="hero-cta-group"
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full max-w-md sm:max-w-none"
        >
          {/* Primary CTA: Prendre un rendez-vous (WhatsApp direct) */}
          <a
            id="hero-primary-appointment-cta"
            href={BRAND.whatsappAppointmentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#7B1E2F] via-[#651725] to-[#450C16] border border-[#B34559]/60 text-[#FFFDF8] text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] shadow-xl shadow-[#4A0E1A]/60 hover:shadow-[#821B2F]/80 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 group"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>Prendre un rendez-vous</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#EAD8C7] group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Secondary CTA */}
          <a
            id="hero-secondary-prestations-cta"
            href="#prestations"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-4 rounded-full bg-[#1A0A0F]/80 hover:bg-[#2C1019]/95 border border-[#D4AF37]/35 hover:border-[#D4AF37]/75 text-[#EAD8C7] text-xs sm:text-sm font-medium uppercase tracking-[0.14em] backdrop-blur-sm transition-all duration-300"
          >
            <span>Découvrir nos prestations</span>
          </a>
        </div>

        {/* WhatsApp & Social Highlight */}
        <div className="mt-12 pt-6 border-t border-[#3A141E]/40 flex items-center justify-center gap-4 text-xs text-[#C8B8AB]">
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
          <span>Contact direct & réservation :</span>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D4AF37] hover:underline font-bold text-sm tracking-wider"
          >
            {BRAND.phoneDisplay}
          </a>
        </div>

      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#a-propos"
        aria-label="Faire défiler vers la section suivante"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 p-2 text-[#C4A77D]/70 hover:text-[#FAF5EF] transition-colors animate-bounce"
      >
        <ChevronDown className="w-5 h-5" />
      </a>
    </section>
  );
};
