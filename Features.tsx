import React from 'react';
import { TRUST_POINTS, PROCESS_STEPS } from '../constants';
import { SectionTitle } from './UIComponents';
import { Heart, Leaf, Sparkles, Flame, ShieldCheck, CheckCircle2 } from 'lucide-react';

const icons = [Leaf, Heart, ShieldCheck, Sparkles, Flame];

export const Trust: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-brand-100/50">
      <div className="container mx-auto">
        <SectionTitle title="Чому обирають Lumuse Home" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {TRUST_POINTS.map((point, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div key={index} className="flex flex-col items-center text-center p-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-brand-600 mb-4 shadow-sm">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <h4 className="font-serif font-bold text-lg text-brand-900 mb-2">{point.title}</h4>
                <p className="text-sm text-brand-700 leading-relaxed">{point.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const Process: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-5xl">
        <SectionTitle title="Як замовити" subtitle="Простий шлях від вашого бажання до отримання посилки." />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Decorative line for desktop */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-brand-200 -z-10" />
          
          {PROCESS_STEPS.map((step, index) => (
            <div key={index} className="relative bg-white p-6 rounded-lg border border-brand-100 shadow-sm hover:border-brand-300 transition-colors text-center md:text-left lg:text-center">
              <div className="w-10 h-10 bg-brand-600 text-white rounded-full flex items-center justify-center font-serif font-bold text-lg mb-4 mx-auto lg:mx-auto md:mx-0">
                {index + 1}
              </div>
              <h4 className="font-bold text-brand-900 mb-2">{step.title}</h4>
              <p className="text-brand-600 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};