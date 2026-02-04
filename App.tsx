import React, { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { Trust, Process } from './components/Features';
import { Reviews } from './components/Reviews';
import { FAQ, Location, Blog } from './components/InfoSections';
import { Footer } from './components/Footer';
import { JsonLd } from './components/JsonLd';
import { Checklist } from './components/Checklist';
import { BlogList, ArticleView } from './components/BlogViews';
import { BLOG_POSTS } from './constants';

type ViewState = 'home' | 'blog' | 'article';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [activeArticleId, setActiveArticleId] = useState<number | null>(null);

  useEffect(() => {
    document.title = "The Candelierka | Соєві свічки ручної роботи | Декор для дому Київ";
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (view: ViewState | 'article', id?: number) => {
    window.scrollTo(0, 0);
    if (view === 'article' && id) {
      setActiveArticleId(id);
      setCurrentView('article');
    } else {
      setCurrentView(view as ViewState);
    }
  };

  const getActivePost = () => BLOG_POSTS.find(p => p.id === activeArticleId);

  return (
    <div className="min-h-screen flex flex-col font-sans text-brand-900 bg-brand-50">
      <JsonLd />
      
      {/* Header with scroll effect */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || currentView !== 'home' ? 'bg-white/95 backdrop-blur-md shadow-sm py-3 text-brand-900' : 'bg-transparent py-6 text-brand-100'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          
          {/* Logo Area - Image removed as requested */}
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={() => handleNavigate('home')}
          >
            {/* Styled Text Logo Only */}
            <div className="flex flex-col leading-none">
              <span className={`text-[10px] uppercase tracking-[0.3em] font-sans font-medium ${isScrolled || currentView !== 'home' ? 'text-brand-500' : 'text-brand-300'}`}>The</span>
              <span className={`text-xl font-serif tracking-wide font-normal ${isScrolled || currentView !== 'home' ? 'text-brand-900' : 'text-brand-100'}`}>Candelierka</span>
            </div>
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
            <button onClick={() => { handleNavigate('home'); setTimeout(() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className={`transition-colors hover:opacity-70 ${isScrolled || currentView !== 'home' ? 'text-brand-900' : 'text-brand-100'}`}>Каталог</button>
            <button onClick={() => { handleNavigate('home'); setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className={`transition-colors hover:opacity-70 ${isScrolled || currentView !== 'home' ? 'text-brand-900' : 'text-brand-100'}`}>Про нас</button>
            <button onClick={() => { handleNavigate('home'); setTimeout(() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className={`transition-colors hover:opacity-70 ${isScrolled || currentView !== 'home' ? 'text-brand-900' : 'text-brand-100'}`}>Відгуки</button>
            <button onClick={() => handleNavigate('blog')} className={`transition-colors hover:opacity-70 ${isScrolled || currentView !== 'home' ? 'text-brand-900' : 'text-brand-100'}`}>Блог</button>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {currentView === 'home' && (
          <>
            <Hero />
            <div id="about"><Trust /></div>
            <Catalog />
            <Process />
            <div id="reviews"><Reviews /></div>
            <FAQ />
            <Location />
            <Blog onNavigate={handleNavigate} />
          </>
        )}

        {currentView === 'blog' && (
          <BlogList onNavigate={handleNavigate} onBack={() => handleNavigate('home')} />
        )}

        {currentView === 'article' && getActivePost() && (
          <ArticleView post={getActivePost()!} onBack={() => handleNavigate('blog')} />
        )}
      </main>

      <Footer />
      <Checklist />
    </div>
  );
}