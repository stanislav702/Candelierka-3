import React, { useState } from 'react';
import { ClipboardCheck, X, Check } from 'lucide-react';

export const Checklist: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm bg-white border border-brand-200 shadow-2xl rounded-lg overflow-hidden text-xs">
      <div className="bg-brand-800 text-white p-3 flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold">
          <ClipboardCheck size={16} /> Технічний Чек-лист
        </div>
        <button onClick={() => setIsOpen(false)} className="hover:text-brand-300"><X size={16} /></button>
      </div>
      <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
        <div>
          <h5 className="font-bold text-brand-900 mb-1">Оновлені дані:</h5>
          <ul className="list-disc list-inside text-brand-600 space-y-1">
            <li className="flex items-center gap-1"><Check size={12} className="text-green-500"/> Назва: The Candelierka</li>
            <li className="flex items-center gap-1"><Check size={12} className="text-green-500"/> Адреса: Київ, пр. Бажана 10</li>
            <li className="flex items-center gap-1"><Check size={12} className="text-green-500"/> Соцмережі: Instagram OK</li>
            <li className="flex items-center gap-1"><Check size={12} className="text-green-500"/> Політика: Повернення додано</li>
          </ul>
        </div>
        <div>
           <h5 className="font-bold text-brand-900 mb-1">Дизайн та Контент:</h5>
           <ul className="list-disc list-inside text-brand-600">
             <li>Фото Hero: Історичний стиль</li>
             <li>Кнопка Hero: Контрастна (Brand-800)</li>
             <li>Відгуки: Реалістичні, додано 5 шт</li>
           </ul>
        </div>
        <div className="flex items-center gap-2 text-green-600 font-semibold mt-2 border-t pt-2">
           <span>SEO: Meta tags оновлено</span>
        </div>
      </div>
    </div>
  );
};