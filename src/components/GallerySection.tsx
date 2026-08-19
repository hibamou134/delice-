import React, { useState } from 'react';
import { GALLERY_ITEMS, GalleryItem } from '../data/cateringData';
import { Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Tous');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const categories = ['Tous', 'Mariages', 'Cuisine', 'Tables & Décoration', 'Réceptions'];

  const filteredItems =
    activeCategory === 'Tous'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (item: GalleryItem) => {
    setSelectedPhoto(item);
  };

  const closeLightbox = () => {
    setSelectedPhoto(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedPhoto) return;
    const currentIndex = filteredItems.findIndex((i) => i.id === selectedPhoto.id);
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedPhoto(filteredItems[prevIndex]);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedPhoto) return;
    const currentIndex = filteredItems.findIndex((i) => i.id === selectedPhoto.id);
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setSelectedPhoto(filteredItems[nextIndex]);
  };

  return (
    <section
      id="galerie"
      className="relative py-16 sm:py-24 bg-[#0A0607] border-t border-[#200A10]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-2.5">
            <ImageIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Portfolio & Créations</span>
          </div>

          <h2
            id="gallery-title"
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#FAF5EE] tracking-tight leading-tight mb-3"
          >
            L’Émotion en Images <br />
            <span className="italic text-[#E8D3B9]">Galerie Événementielle</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#C2B2A4] font-light leading-relaxed">
            Plongez dans l'univers de Traiteur Délice Hajar à travers une sélection de nos tables,
            mets gastronomiques et ambiances de réception.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-wider font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[#72202E] text-[#FAF5EF] border border-[#D4AF37]/50 shadow-md shadow-[#4A1420]/40'
                  : 'bg-[#15090D] text-[#B8A699] border border-[#2D1219] hover:bg-[#200D14] hover:text-[#FAF5EF]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid - strictly NO humans in images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer border border-[#38141F] hover:border-[#D4AF37]/60 shadow-xl bg-[#14080B] transition-all duration-500 hover:-translate-y-1"
            >
              <div className="h-60 sm:h-64 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-[0.88] contrast-[1.04]"
                />
              </div>

              {/* Hover overlay with title & icon */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#100508] via-[#100508]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-end">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif text-base sm:text-lg text-[#FAF5EF] font-normal mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#CBB9AB] font-light line-clamp-2">
                  {item.caption}
                </p>

                <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#1F0A11]/80 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedPhoto && (
        <div
          id="gallery-lightbox-modal"
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 transition-opacity duration-300"
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-[#200A10] border border-[#D4AF37]/40 text-[#E8D3B9] hover:text-white z-50"
            aria-label="Fermer la vue plein écran"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Prev Navigation */}
          <button
            onClick={handlePrev}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#18070C]/80 border border-[#3D1420] text-[#E8D3B9] hover:text-white z-50 hover:scale-110 transition-transform"
            aria-label="Photo précédente"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Next Navigation */}
          <button
            onClick={handleNext}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#18070C]/80 border border-[#3D1420] text-[#E8D3B9] hover:text-white z-50 hover:scale-110 transition-transform"
            aria-label="Photo suivante"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Main Modal Image Content */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center"
          >
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              referrerPolicy="no-referrer"
              className="max-h-[65vh] w-auto object-contain rounded-2xl border border-[#481825] shadow-2xl"
            />
            <div className="text-center mt-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-medium">
                {selectedPhoto.category}
              </span>
              <h3 className="font-serif text-lg sm:text-xl text-[#FAF5EF] font-normal mt-0.5">
                {selectedPhoto.title}
              </h3>
              <p className="text-xs text-[#C9B8AA] font-light mt-0.5">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
