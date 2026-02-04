import React from 'react';
import { HERO_DATA } from '../constants';
import { Button } from './UIComponents';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToCatalog = () => {
    const element = document.getElementById('catalog');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden bg-brand-900">
      {/* Background Image removed as requested. Using solid brand color. */}
      
      {/* Decorative gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-900 via-brand-800 to-brand-900 opacity-50" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Decorative text element */}
        <div className="mb-6 flex flex-col items-center justify-center text-brand-100">
           <span className="text-sm md:text-base tracking-[0.3em] font-sans font-medium uppercase mb-2 text-brand-300">The</span>
           <span className="text-5xl md:text-7xl lg:text-8xl font-serif tracking-tight font-normal">
             Candelierka
           </span>
        </div>

        <span className="inline-block py-1 px-3 mb-8 border border-brand-300/30 rounded-full text-brand-200 text-xs tracking-widest uppercase">
          {HERO_DATA.location}
        </span>
        
        <p className="text-lg md:text-xl text-brand-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          {HERO_DATA.subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={scrollToCatalog} className="bg-brand-200 text-brand-900 hover:bg-brand-100 border border-transparent shadow-xl transition-all hover:scale-105 px-10 py-4 text-base">
            {HERO_DATA.cta}
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-brand-300/50">
        <ArrowDown size={32} />
      </div>
    </section>
  );
};