import React from 'react';
import { BRAND } from '../data/cateringData';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside
      id="floating-whatsapp-container"
      aria-label="Contact direct WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center"
    >
      <a
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        id="floating-whatsapp-btn"
        className="relative group w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl shadow-[#25D366]/40 hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-white/20"
        aria-label="Contacter Délice Hajar sur WhatsApp"
        title="WhatsApp : 0768103490"
      >
        {/* Subtle breathing ripple effect */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none" />

        {/* WhatsApp Icon */}
        <MessageCircle className="w-7 h-7 fill-white stroke-none relative z-10" />
      </a>
    </aside>
  );
};
