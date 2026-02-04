import React from 'react';
import { SHAFA_PROFILE_URL, INSTAGRAM_URL } from '../constants';
import { Instagram, ShoppingBag } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-900 text-brand-200 py-12 px-4 border-t border-brand-800">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-serif text-white mb-2">The Candelierka</h2>
          <p className="text-sm text-brand-400 max-w-xs">
            Соєві свічки та декор ручної роботи. <br/>
            Створено з любов'ю в Києві.
          </p>
        </div>
        
        <div className="flex gap-6">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex flex-col items-center gap-1 group" aria-label="Instagram">
            <Instagram size={24} className="group-hover:scale-110 transition-transform" />
            <span className="text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Instagram</span>
          </a>
          <a href={SHAFA_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex flex-col items-center gap-1 group" aria-label="Shafa">
            <ShoppingBag size={24} className="group-hover:scale-110 transition-transform" />
            <span className="text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Shafa</span>
          </a>
        </div>
        
        <div className="text-center md:text-right text-xs text-brand-500">
          <p>&copy; {new Date().getFullYear()} The Candelierka. Всі права захищено.</p>
          <p className="mt-1">Політика конфіденційності | Публічна оферта</p>
        </div>
      </div>
    </footer>
  );
};