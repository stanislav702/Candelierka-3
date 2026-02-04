import React, { useState } from 'react';
import { FAQS, BLOG_POSTS, CONTACT_INFO, SHAFA_PROFILE_URL } from '../constants';
import { SectionTitle, Button } from './UIComponents';
import { Plus, Minus, MapPin, Clock, MessageCircle, AlertCircle, ArrowRight } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 px-4 bg-brand-50">
      <div className="container mx-auto max-w-3xl">
        <SectionTitle title="Часті питання" />
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div key={index} className="bg-white rounded-sm border border-brand-200 overflow-hidden">
              <button
                className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium text-brand-900">{faq.question}</span>
                {openIndex === index ? <Minus size={20} className="text-brand-500" /> : <Plus size={20} className="text-brand-400" />}
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 text-brand-600 text-sm leading-relaxed border-t border-brand-100 pt-4 bg-brand-50/50">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Location: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-white border-t border-brand-100">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <SectionTitle title="Контакти та Запис" align="left" subtitle="Завжди на зв'язку для ваших замовлень." />
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-100 rounded-full text-brand-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-900">Локація</h4>
                  <p className="text-brand-600">{CONTACT_INFO.city}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-100 rounded-full text-brand-600">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-900">Графік обробки замовлень</h4>
                  <p className="text-brand-600">{CONTACT_INFO.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-100 rounded-full text-brand-600">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-900">Зв'язок</h4>
                  <p className="text-brand-600 mb-2">Пишіть у повідомлення на Shafa</p>
                </div>
              </div>
            </div>
            
            <a href={SHAFA_PROFILE_URL} target="_blank" rel="noopener noreferrer">
              <Button className="gap-2">Написати майстру</Button>
            </a>
            
            <div className="mt-8 p-4 bg-brand-50 border border-brand-100 rounded-sm">
              <div className="flex gap-2 text-brand-800 text-xs font-semibold mb-1">
                <AlertCircle size={14} /> 
                <span>Умови повернення</span>
              </div>
              <p className="text-xs text-brand-500 leading-relaxed">
                На персоналізовані свічки (індивідуальний аромат, колір, гравіювання) повернення не здійснюється. 
                Обмін можливий лише у випадку пошкодження при транспортуванні.
              </p>
            </div>
          </div>
          
          <div className="h-[400px] w-full bg-brand-100 rounded-lg overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-500">
             {/* Map centered on Kyiv, Bazhana Ave */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2543.024508493012!2d30.62747631572979!3d50.39868897946831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4c5b367809939%3A0x69611685d34208d0!2z0L_RgNC-0YHQvy4g0JzQuNC60L7Qu9C4INCR0LDRltCw0L3QsCwgMTAsINCa0LjRl9CyLCAwMjAwMA!5e0!3m2!1suk!2sua!4v1697555555555!5m2!1suk!2sua" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Map of Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

interface BlogProps {
  onNavigate: (view: 'article' | 'blog', id?: number) => void;
}

export const Blog: React.FC<BlogProps> = ({ onNavigate }) => {
  return (
    <section className="py-20 px-4 bg-brand-50">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <SectionTitle title="Корисні поради" align="left" />
            <button 
              onClick={() => onNavigate('blog')}
              className="mb-12 text-brand-600 hover:text-brand-900 font-medium flex items-center gap-2 group focus:outline-none"
            >
                Всі статті <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <div 
              key={post.id} 
              onClick={() => onNavigate('article', post.id)}
              className="bg-white p-6 rounded-sm shadow-sm border-t-4 border-brand-300 hover:border-brand-500 transition-colors cursor-pointer group"
            >
              <span className="text-xs text-brand-400 font-mono mb-2 block">{post.date}</span>
              <h3 className="text-xl font-serif font-bold text-brand-900 mb-3 group-hover:text-brand-600 transition-colors">{post.title}</h3>
              <p className="text-brand-600 text-sm mb-4">{post.summary}</p>
              <span className="text-brand-500 text-xs font-bold uppercase tracking-wider group-hover:underline decoration-brand-300 underline-offset-4">Читати далі</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};