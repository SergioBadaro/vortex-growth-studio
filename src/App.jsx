import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ComparisonSection from './components/ComparisonSection';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <ComparisonSection />
        <Services />
        <Portfolio />
        <Pricing />
        <Faq />
        <ContactSection />
      </main>
      <Footer />

      {/* Botão Flutuante de WhatsApp */}
      <a
        href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Vi%20o%20site%20da%20Vortex%20Growth%20Studio%20e%20quero%20um%20diagn%C3%B3stico%20para%20minha%20empresa."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 flex items-center justify-center shadow-xl shadow-emerald-500/30 hover:scale-110 transition-all"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
      </a>
    </div>
  );
}
