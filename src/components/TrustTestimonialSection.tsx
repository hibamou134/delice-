import React from 'react';
import { BRAND } from '../data/cateringData';
import { Heart, Instagram, Sparkles, Star } from 'lucide-react';

export const TrustTestimonialSection: React.FC = () => {
  return (
    <section
      id="temoignages-engagement"
      className="relative py-14 sm:py-18 bg-[#0A0607] border-t border-[#200A10]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#180A0E] to-[#12070A] border border-[#3E1420] shadow-2xl relative overflow-hidden">
          
          <div className="w-12 h-12 mx-auto rounded-2xl bg-[#3B111D] border border-[#7D2235]/40 flex items-center justify-center text-[#D4AF37] mb-6">
            <Heart className="w-5 h-5 fill-[#D4AF37]/20" />
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl text-[#FAF5EE] font-normal tracking-tight mb-4">
            Votre Satisfaction est au Cœur de Notre Engagement
          </h2>

          <p className="text-sm sm:text-base text-[#C7B7A9] font-light max-w-2xl mx-auto leading-relaxed mb-8">
            Chaque mariage, chaque réunion de famille et chaque événement d'entreprise est préparé avec
            la même passion du travail bien fait et le souci constant de votre bonheur et de celui de vos convives.
          </p>

          <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 bg-[#200A11]/70 px-6 py-3.5 rounded-2xl border border-[#481724]">
            <div className="flex items-center space-x-1 text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
              ))}
            </div>
            <span className="text-xs text-[#EAD8C7]">
              Découvrez nos retours d'événements et stories en direct sur Instagram :
            </span>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#D4AF37] hover:underline"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{BRAND.instagram}</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
