import React from 'react';
import { PRODUCTS } from '../constants';
import { SectionTitle, Button } from './UIComponents';
import { ExternalLink, ShoppingBag } from 'lucide-react';

export const Catalog: React.FC = () => {
  return (
    <section id="catalog" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <SectionTitle 
          title="Каталог виробів" 
          subtitle="Оберіть свій ідеальний аромат та форму для створення затишку." 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group flex flex-col">
              {/* Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-brand-50 mb-4">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Optional: Add a "Quick View" or overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
              
              {/* Product Details */}
              <div className="flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-serif font-medium text-brand-900 leading-tight pr-2">{product.title}</h3>
                </div>
                
                <div className="text-xl font-serif text-brand-800 font-bold mb-3">
                  {product.price} ₴
                </div>

                <p className="text-brand-600 text-sm mb-2 line-clamp-2">{product.description}</p>
                <div className="text-xs text-brand-400 mb-4 font-medium uppercase tracking-wide">
                  {product.details}
                </div>
                
                <a 
                  href={product.shafaLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-auto"
                >
                  <Button fullWidth variant="secondary" className="gap-2 bg-brand-100 hover:bg-brand-200 text-brand-900">
                    <ShoppingBag size={18} />
                    Купити
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <a href="https://shafa.ua/uk/member/lumuse.home" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="gap-2 px-8 py-3 border-brand-300 text-brand-800 hover:bg-brand-50">
              Дивитись всі товари <ExternalLink size={16} />
            </Button>
           </a>
        </div>
      </div>
    </section>
  );
};