import React from 'react';
import { BRAND, INSTAGRAM_POSTS } from '../data/cateringData';
import { Instagram, ArrowUpRight, Heart } from 'lucide-react';

export const InstagramSection: React.FC = () => {
  return (
    <section
      id="instagram"
      className="relative py-16 sm:py-24 bg-[#0F0B0C] border-t border-[#250E15]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-5">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-3">
              <Instagram className="w-3.5 h-3.5 text-[#E1306C]" />
              <span>Réseaux Sociaux</span>
            </div>
            <h2
              id="instagram-section-title"
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#FAF5EE] tracking-tight"
            >
              Suivez Nos Créations <br />
              <span className="italic text-[#E8D3B9]">{BRAND.instagram}</span>
            </h2>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="instagram-main-cta"
            className="w-fit inline-flex items-center space-x-2 px-6 py-3.5 rounded-full bg-[#200A10] hover:bg-[#33101B] border border-[#521C2A] text-[#FAF5EF] text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300 hover:scale-105"
          >
            <Instagram className="w-4 h-4 text-[#E1306C]" />
            <span>Voir Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" />
          </a>
        </div>

        {/* Instagram Visual Feed Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl overflow-hidden aspect-square border border-[#33111A] bg-[#14080B] block"
            >
              <img
                src={post.image}
                alt={post.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 brightness-[0.85]"
              />

              {/* Instagram Hover Overlay */}
              <div className="absolute inset-0 bg-[#120508]/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between text-center">
                <div className="flex justify-end">
                  <Instagram className="w-4 h-4 text-[#E8D3B9]" />
                </div>
                <div>
                  <p className="text-[11px] font-serif text-[#FAF5EF] leading-tight mb-1">
                    {post.title}
                  </p>
                  <span className="text-[9px] uppercase tracking-wider text-[#D4AF37] font-medium">
                    {post.likes}
                  </span>
                </div>
                <div className="flex items-center justify-center space-x-1 text-[10px] text-[#E8D3B9]">
                  <Heart className="w-3 h-3 text-[#E1306C] fill-[#E1306C]" />
                  <span>Délice Hajar</span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
