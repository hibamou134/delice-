import React from 'react';
import { IMAGES } from '../data/cateringData';
import { Sparkles, CheckCircle2, HeartHandshake, Utensils, Award, Users } from 'lucide-react';

export const SignatureSection: React.FC = () => {
  const points = [
    {
      icon: Utensils,
      title: 'Cuisine marocaine raffinée',
      desc: 'Des recettes authentiques magnifiées par des produits de première fraîcheur.',
    },
    {
      icon: Sparkles,
      title: 'Présentation élégante',
      desc: 'Un dressage artistique qui émerveille vos invités dès le premier regard.',
    },
    {
      icon: Award,
      title: 'Menus personnalisés',
      desc: 'Une composition adaptée aux spécificités et aux désirs de chaque célébration.',
    },
    {
      icon: Users,
      title: 'Service professionnel',
      desc: 'Une équipe attentive à chaque convive tout au long de la réception.',
    },
    {
      icon: CheckCircle2,
      title: 'Attention aux détails',
      desc: 'Des nappages aux arômes du thé, chaque élément fait l’objet d’un soin rigoureux.',
    },
    {
      icon: HeartHandshake,
      title: 'Accompagnement personnalisé',
      desc: 'Une écoute attentive dès le premier contact pour vous guider sereinement.',
    },
  ];

  return (
    <section
      id="savoir-faire"
      className="relative py-16 sm:py-24 bg-[#0F0B0C] border-t border-[#250E15] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Editorial Tableware Photo (Strictly NO humans) */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden border border-[#4A1724]/70 shadow-2xl shadow-black/80 bg-[#1A0A0F]">
              <img
                src={IMAGES.savoirFaire}
                alt="Art de la table et savoir-faire Traiteur Délice Hajar"
                referrerPolicy="no-referrer"
                className="w-full h-[420px] sm:h-[480px] object-cover object-center brightness-[0.88] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0B0C] via-transparent to-transparent opacity-75" />
            </div>

            {/* Floating Luxury Quote Badge */}
            <div className="absolute -bottom-5 -right-3 sm:-right-5 max-w-[240px] sm:max-w-[270px] p-4 sm:p-5 rounded-2xl bg-[#1D0A11]/95 backdrop-blur-md border border-[#D4AF37]/50 shadow-2xl shadow-black/70">
              <div className="flex items-center space-x-2 text-[#D4AF37] mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">Excellence & Passion</span>
              </div>
              <p className="text-xs text-[#EAD8C7] italic leading-relaxed font-serif">
                « Offrir à vos invités l’émotion d’une table d’exception et la chaleur des grandes réceptions. »
              </p>
            </div>
          </div>

          {/* Right Column: Text & Values */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-2.5">
              <span className="w-6 h-[1px] bg-[#D4AF37]" />
              <span>Exigence & Authenticité</span>
            </div>

            <h2
              id="savoir-faire-title"
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#FAF5EF] tracking-tight leading-tight mb-4"
            >
              Notre Savoir-Faire <br />
              <span className="italic text-[#E8D3B9]">Célébrer Chaque Instant</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#C7B7A9] font-light leading-relaxed mb-8">
              Chez Traiteur Délice Hajar, nous concevons chaque réception comme une œuvre unique.
              Nous allions la richesse culinaire marocaine ancestrale aux standards les plus élevés du service traiteur contemporain.
            </p>

            {/* 6 Grid Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {points.map((pt, idx) => {
                const IconComponent = pt.icon;
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#16090D]/60 border border-[#2D1219] hover:border-[#D4AF37]/35 transition-colors duration-300"
                  >
                    <div className="flex items-center space-x-2.5 mb-1.5">
                      <div className="w-7 h-7 rounded-lg bg-[#38101C] flex items-center justify-center text-[#D4AF37] shrink-0">
                        <IconComponent className="w-3.5 h-3.5" />
                      </div>
                      <h3 className="font-serif text-base text-[#FAF4ED] font-normal">
                        {pt.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#B5A599] font-light leading-relaxed pl-9">
                      {pt.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
