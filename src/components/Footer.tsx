import React from 'react';
import { CategoryId, PageView } from '../types/book';
import { CATEGORIES } from '../data/categories';

interface FooterProps {
  onNavigate: (page: PageView) => void;
  onSelectCategory: (category: CategoryId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectCategory }) => {
  return (
    <footer className="border-t border-[#4A3324]/15 bg-[#163024] text-[#FBF8F3]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-serif text-2xl font-bold tracking-[0.06em] text-[#FBF8F3] cursor-pointer"
            >
              BOOKWORLD
            </button>
            <p className="text-sm leading-relaxed text-[#D6CBB8] max-w-sm">
              O‘zbek va jahon adabiyotining sara durdonalarini birlashtirgan premium raqamli
              kutubxona va kitob do‘koni. Toshkent bo‘ylab tezkor yetkazib berish va bepul
              mutolaa namunalari.
            </p>
            <p className="text-xs text-[#C8A46B]">
              Mualliflik huquqiga hurmat · Rasmiy nashrlar
            </p>
          </div>

          {/* Categories Quick Links */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#C8A46B]">
              Asosiy yo‘nalishlar
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#E6DDD0]">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="text-left hover:text-white transition-colors truncate cursor-pointer"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Platform Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#C8A46B]">
              Bo‘limlar
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E6DDD0]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Bosh sahifa
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  To‘liq katalog (156 ta kitob)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('library')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Raqamli kutubxona va ro‘yxatlar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('wishlist')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Saralangan kitoblar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('checkout')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Savat va buyurtma
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-[#D6CBB8] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} BOOKWORLD. Barcha huquqlar himoyalangan.</p>
          <p>Toshkent, O‘zbekiston · Narxlar so‘mda (UZS) ko‘rsatilgan</p>
        </div>
      </div>
    </footer>
  );
};
