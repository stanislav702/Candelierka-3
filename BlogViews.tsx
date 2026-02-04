import React from 'react';
import { BLOG_POSTS } from '../constants';
import { SectionTitle, Button } from './UIComponents';
import { ArrowLeft, Calendar } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogListProps {
  onNavigate: (view: 'article', id: number) => void;
  onBack: () => void;
}

interface ArticleProps {
  post: BlogPost;
  onBack: () => void;
}

export const BlogList: React.FC<BlogListProps> = ({ onNavigate, onBack }) => {
  return (
    <div className="min-h-screen bg-brand-50 pt-28 pb-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <Button variant="outline" onClick={onBack} className="mb-8 border-none hover:bg-transparent pl-0 gap-2">
          <ArrowLeft size={20} /> На головну
        </Button>
        
        <SectionTitle title="Блог The Candelierka" subtitle="Статті про затишок, декор та догляд за свічками" />
        
        <div className="grid gap-8">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="bg-white p-8 rounded-sm shadow-sm border-l-4 border-brand-300 hover:border-brand-500 transition-all flex flex-col md:flex-row gap-6">
               <div className="flex-grow">
                  <div className="flex items-center gap-2 text-brand-400 text-sm font-mono mb-2">
                    <Calendar size={14} /> {post.date}
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-brand-900 mb-3">{post.title}</h3>
                  <p className="text-brand-600 mb-4">{post.summary}</p>
                  <Button onClick={() => onNavigate('article', post.id)} variant="outline" className="text-xs uppercase tracking-widest">
                    Читати статтю
                  </Button>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ArticleView: React.FC<ArticleProps> = ({ post, onBack }) => {
  return (
    <div className="min-h-screen bg-white pt-28 pb-20 px-4">
      <div className="container mx-auto max-w-3xl">
        <Button variant="outline" onClick={onBack} className="mb-8 border-none hover:bg-transparent pl-0 gap-2">
          <ArrowLeft size={20} /> Всі статті
        </Button>

        <article>
          <header className="mb-10 text-center">
            <span className="inline-block py-1 px-3 mb-4 bg-brand-100 text-brand-600 rounded-full text-xs font-mono">
              {post.date}
            </span>
            <h1 className="text-3xl md:text-5xl font-serif text-brand-900 leading-tight mb-6">
              {post.title}
            </h1>
            <div className="h-1 w-20 bg-brand-400 mx-auto rounded-full"></div>
          </header>

          <div 
            className="prose prose-brand prose-lg mx-auto text-brand-700 leading-relaxed font-light"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-16 pt-8 border-t border-brand-100 text-center">
            <p className="italic text-brand-500 mb-6">Сподобалась стаття? Поділіться з друзями або замовте свічку для затишку.</p>
            <a href="#catalog" onClick={(e) => { e.preventDefault(); window.location.hash = 'catalog'; window.location.reload(); }}>
              <Button>Перейти до каталогу</Button>
            </a>
          </div>
        </article>
      </div>
    </div>
  );
};