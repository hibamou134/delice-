import React from 'react';
import { SERVICES, BRAND } from '../data/cateringData';
import { Sparkles, MessageCircle } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const handleServiceClick = (serviceTitle: string) => {
    const text = `Bonjour Délice Hajar, je souhaite me renseigner pour une prestation : ${serviceTitle}.`;
    window.open(`https://wa.me/33768103490?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section
      id="prestations"
      className="relative py-16 sm:py-24 bg-[#0A0607] border-t border-[#250D14]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Nos Prestations</span>
          </div>
          <h2
            id="services-section-title"
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#FAF5EE] tracking-tight mb-3"
          >
            Créateurs de Réceptions <br />
            <span className="italic text-[#E8D3B9]">Sur Mesure</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#C2B2A4] font-light max-w-xl mx-auto">
            Découvrez nos prestations personnalisées pour chacun de vos moments d'exception.
          </p>
        </div>

        {/* Normal / Classic Grid Cards Layout - strictly NO humans */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.slice(0, 4).map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="group rounded-2xl overflow-hidden bg-[#14080B] border border-[#33111A] hover:border-[#D4AF37]/50 transition-all duration-300 shadow-xl flex flex-col hover:-translate-y-1"
            >
              {/* Image with Tag */}
              <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-[#1D0A11]">
                <img
                  src={service.image}
                  alt={service.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 brightness-[0.9]"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#18070C]/85 backdrop-blur-md border border-[#D4AF37]/40 text-[10px] uppercase tracking-[0.15em] text-[#E8D3B9] font-medium">
                  {service.number} • {service.tag}
                </div>
              </div>

              {/* Title & Content Below Image */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#FAF5EF] font-normal mb-2 group-hover:text-[#E8D3B9] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#BFAEA2] font-light leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>

                <button
                  onClick={() => handleServiceClick(service.title)}
                  className="w-full py-2.5 rounded-xl bg-[#230C13] hover:bg-[#3B111D] border border-[#4D1C28] hover:border-[#D4AF37]/40 text-[#E8D3B9] hover:text-white text-xs font-medium uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 mt-auto"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Se renseigner sur WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
