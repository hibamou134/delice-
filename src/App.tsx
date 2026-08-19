import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';
import { ServicesSection } from './components/ServicesSection';
import { SignatureSection } from './components/SignatureSection';
import { GallerySection } from './components/GallerySection';
import { TrustTestimonialSection } from './components/TrustTestimonialSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0F0B0C] text-[#F7F3EE] flex flex-col font-sans selection:bg-[#72202E] selection:text-[#FAF6F0]">
      {/* Top Luxury Navbar with Royal Logo and Prominent Phone Number */}
      <Navbar />

      {/* Main Page Content */}
      <main className="flex-1">
        {/* 1. Fullscreen Hero (Strictly empty luxury banquet hall, no humans) */}
        <Hero />

        {/* 2. Maison Délice Hajar - Compact Introduction */}
        <IntroSection />

        {/* 3. Prestations - Classic Grid with Top Images */}
        <ServicesSection />

        {/* 4. Notre Savoir-Faire (Tableware & Cuisine, strictly NO humans) */}
        <SignatureSection />

        {/* 5. Gallery with Categories & Fullscreen Lightbox (Strictly NO humans) */}
        <GallerySection />

        {/* 6. Engagement & Satisfaction Trust Section */}
        <TrustTestimonialSection />

        {/* 7. Instagram Visual Feed (@delice_hajar) */}
        <InstagramSection />

        {/* 8. Contact Direct & Rendez-vous Section (No input forms, pure direct contact) */}
        <ContactSection />
      </main>

      {/* Luxury Footer with Logo */}
      <Footer />

      {/* Pure Floating WhatsApp Circular Button without text (0768103490) */}
      <FloatingWhatsApp />
    </div>
  );
}
