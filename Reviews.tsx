import React from 'react';
import { REVIEWS } from '../constants';
import { SectionTitle } from './UIComponents';
import { Quote } from 'lucide-react';

export const Reviews: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-brand-900 text-brand-50">
      <div className="container mx-auto">
        <SectionTitle 
          title="Відгуки клієнтів" 
          subtitle="Що кажуть ті, хто вже додав затишку в свій дім." 
        />
        <div className="h-1 w-20 bg-brand-400 mx-auto rounded-full mb-12 -mt-8 opacity-50"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-brand-800/50 p-8 rounded-sm backdrop-blur-sm border border-brand-700 relative">
              <Quote className="absolute top-6 left-6 text-brand-600/40 w-10 h-10" />
              <p className="text-brand-100 italic mb-6 relative z-10 pt-4 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center text-xs font-bold text-brand-900">
                  {review.author[0]}
                </div>
                <span className="text-sm font-semibold text-brand-300">{review.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};