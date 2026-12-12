import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { Book, BookFormat, CategoryId, PageView } from '../types/book';
import { CATEGORIES } from '../data/categories';
import { BookCard } from './BookCard';

interface HomePageProps {
  books: Book[];
  wishlistIds: string[];
  recentlyViewedIds: string[];
  onNavigate: (page: PageView) => void;
  onSearchCatalog: (query: string) => void;
  onSelectCategory: (category: CategoryId) => void;
  onSelectBook: (bookId: string) => void;
  onToggleWishlist: (bookId: string) => void;
  onAddToCart: (bookId: string, format: BookFormat) => void;
  onOpenReader: (bookId: string) => void;
}

const FEATURED_TABS: { id: 'all' | CategoryId; label: string }[] = [
  { id: 'all', label: 'Barcha sara asarlar' },
  { id: 'fiction', label: 'Badiiy adabiyot' },
  { id: 'literature', label: 'Mumtoz adabiyot' },
  { id: 'business', label: 'Biznes' },
  { id: 'history', label: 'Tarix' },
  { id: 'science', label: 'Fan' },
  { id: 'philosophy', label: 'Falsafa' },
];

export const HomePage: React.FC<HomePageProps> = ({
  books,
  wishlistIds,
  recentlyViewedIds,
  onNavigate,
  onSearchCatalog,
  onSelectCategory,
  onSelectBook,
  onToggleWishlist,
  onAddToCart,
  onOpenReader,
}) => {
  const [heroQuery, setHeroQuery] = useState('');
  const [featuredTab, setFeaturedTab] = useState<'all' | CategoryId>('all');
  const [discoveryTab, setDiscoveryTab] = useState<'recommended' | 'recent'>('recommended');

  const featuredBooks = useMemo(() => {
    if (featuredTab === 'all') {
      return books.filter((b) => b.featured).slice(0, 6);
    }
    return books.filter((b) => b.category === featuredTab).slice(0, 6);
  }, [books, featuredTab]);

  const recommendedBooks = useMemo(() => {
    if (recentlyViewedIds.length > 0) {
      const recentCategories = new Set(
        recentlyViewedIds
          .map((id) => books.find((b) => b.id === id)?.category)
          .filter(Boolean)
      );
      const matched = books.filter(
        (b) => recentCategories.has(b.category) && !recentlyViewedIds.includes(b.id)
      );
      if (matched.length >= 3) return matched.slice(0, 3);
    }
    return books.filter((b) => b.rating >= 4.9).slice(3, 6);
  }, [books, recentlyViewedIds]);

  const recentlyViewedBooks = useMemo(() => {
    return recentlyViewedIds
      .map((id) => books.find((b) => b.id === id))
      .filter((b): b is Book => Boolean(b))
      .slice(0, 3);
  }, [books, recentlyViewedIds]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchCatalog(heroQuery.trim());
  };

  return (
    <main>
      {/* SECTION 1: Editorial Storefront Hero */}
      <section className="border-b border-[#4A3324]/12 bg-[#FBF8F3]">
        <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Left Copy & Search */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#845938]">
                <span>Raqamli kutubxona</span>
                <span aria-hidden="true">·</span>
                <span>Onlayn kitob do‘koni</span>
              </div>

              <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#163024] sm:text-5xl lg:text-[54px]">
                Mutolaa san’ati va tafakkur xazinasi
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A3324]">
                O‘zbek va jahon adabiyotining 156 ta sara nashri — badiiy asarlar,
                falsafa, tarix, fan va biznes kitoblari. Har bir asarning raqamli
                namunasini bepul o‘qing yoki bosma nashrga buyurtma bering.
              </p>

              {/* Hero Instant Search */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center"
              >
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6A5D52]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Kitob nomi, muallif yoki mavzu izlang..."
                    aria-label="Kitob qidirish"
                    className="h-12 w-full rounded-md border border-[#4A3324]/25 bg-white/80 pl-10 pr-4 text-sm text-[#163024] placeholder:text-[#6A5D52] focus:border-[#163024] focus:outline-none focus:ring-1 focus:ring-[#163024]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#163024] px-6 text-sm font-medium text-[#FBF8F3] hover:bg-[#1F4534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Qidirish</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              {/* Secondary Editorial Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-6 text-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#163024] underline decoration-[#845938]/50 underline-offset-4 hover:decoration-[#163024] transition-colors cursor-pointer"
                >
                  <span>Barcha 156 kitobni ko‘rish</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenReader('lit-2')}
                  className="inline-flex items-center gap-1.5 font-medium text-[#4A3324] hover:text-[#163024] transition-colors cursor-pointer"
                >
                  <BookOpen className="h-4 w-4 text-[#845938]" aria-hidden="true" />
                  <span>«O‘tkan kunlar»dan namuna o‘qish</span>
                </button>
              </div>
            </div>

            {/* Right Editorial Photography */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[320px] overflow-hidden rounded-lg border border-[#4A3324]/15 bg-[#163024]">
                <img
                  src="/src/assets/images/hero_bookstore_salon_1797050386453.jpg"
                  alt="BOOKWORLD adabiy saloni va kitob javonlari"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover lg:h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#163024]/80 via-[#163024]/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-[#FBF8F3]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#D6CBB8]">
                      Haftaning sara nashri
                    </p>
                    <p className="mt-1 font-serif text-xl font-medium">
                      O‘zbek va jahon mumtoz kolleksiyasi
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('literature')}
                    className="rounded-md bg-[#FBF8F3] px-3.5 py-2 text-xs font-semibold text-[#163024] hover:bg-[#F2EBE0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    To‘plamga o‘tish
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width Editorial Metric Strip Below Hero Split */}
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#4A3324]/12 pt-8 lg:grid-cols-4">
            <div>
              <p className="font-serif text-2xl font-semibold text-[#163024] tabular-nums">
                156 ta
              </p>
              <p className="mt-1 text-xs text-[#6A5D52]">
                Noyob va tekshirilgan nashrlar
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-[#163024] tabular-nums">
                12 ta
              </p>
              <p className="mt-1 text-xs text-[#6A5D52]">
                Badiiy, ilmiy va biznes yo‘nalishlar
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-[#163024]">
                Bepul namuna
              </p>
              <p className="mt-1 text-xs text-[#6A5D52]">
                Har bir kitobda raqamli mutolaa imkoniyati
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-[#163024] tabular-nums">
                300 000 so‘m
              </p>
              <p className="mt-1 text-xs text-[#6A5D52]">
                Dan yuqori buyurtmalarga bepul yetkazish
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Featured Collection Grid */}
      <section className="bg-[#F2EBE0]/45 py-14 sm:py-16 border-b border-[#4A3324]/12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#845938]">
                Muharrirlar tanlovi
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#163024]">
                Tanlangan nashrlar
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#163024] hover:text-[#4A3324] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>To‘liq katalogni ochish</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Interactive Category Filter Segmented Bar */}
          <div
            role="tablist"
            aria-label="Tanlangan toifalar"
            className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
          >
            {FEATURED_TABS.map((tab) => {
              const active = featuredTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFeaturedTab(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#163024] text-[#FBF8F3]'
                      : 'border border-[#4A3324]/20 bg-[#FBF8F3] text-[#4A3324] hover:border-[#163024] hover:text-[#163024]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 3-Column Book Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isWishlisted={wishlistIds.includes(book.id)}
                onSelectBook={onSelectBook}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onOpenReader={onOpenReader}
              />
            ))}
          </div>

          {/* 12 Category Index Links */}
          <div className="mt-12 border-t border-[#4A3324]/15 pt-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#6A5D52]">
              Barcha 12 ta adabiy va ilmiy bo‘lim
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="rounded-md border border-[#4A3324]/15 bg-[#FBF8F3] px-3.5 py-2.5 text-left transition-colors hover:border-[#163024] hover:bg-white cursor-pointer"
                >
                  <p className="text-sm font-semibold text-[#163024] truncate">{cat.name}</p>
                  <p className="mt-0.5 text-[11px] text-[#6A5D52] tabular-nums">13 ta asar</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Editorial Reading Salon & Digital Library Feature */}
      <section className="bg-[#FBF8F3] py-14 sm:py-16 border-b border-[#4A3324]/12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-lg border border-[#4A3324]/15">
                  <img
                    src="/src/assets/images/editorial_reading_table_1797050386919.jpg"
                    alt="Ochiq kitob va mutolaa stoli"
                    referrerPolicy="no-referrer"
                    className="h-full min-h-[240px] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-lg border border-[#4A3324]/15">
                  <img
                    src="/src/assets/images/collection_reading_lounge_1797050388697.jpg"
                    alt="Raqamli kutubxona o'qish zali"
                    referrerPolicy="no-referrer"
                    className="h-full min-h-[240px] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-lg border border-[#4A3324]/15 bg-[#F2EBE0]/65 p-8 lg:col-span-6 lg:p-10">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#845938]">
                Raqamli kutubxona tajribasi
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163024]">
                Xarid qilishdan avval kitob ichiga nazar soling
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A3324]">
                BOOKWORLD raqamli o‘qish muhiti mutolaa uchun maxsus yaratilgan: shrift
                o‘lchamini sozlash, issiq qog‘oz yoki tungi o‘rmon mavzusini tanlash,
                xatcho‘p qo‘yish va shaxsiy o‘qish ro‘yxatlarini yuritish imkoniyati
                mavjud. Barcha namunalar mualliflik huquqiga qat’iy rioya qilgan holda
                ochiq meros yoki nashriyot ruxsati bilan taqdim etiladi.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenReader('lit-1')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#163024] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] hover:bg-[#1F4534] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Mutolaa namunasini sinash</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('library')}
                  className="inline-flex items-center gap-2 rounded-md border border-[#4A3324]/25 bg-[#FBF8F3] px-5 py-2.5 text-sm font-medium text-[#163024] hover:border-[#163024] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Kutubxonani ochish</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Recommended & Recently Viewed Tabbed Shelf */}
      <section className="bg-[#FBF8F3] py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#845938]">
                Shaxsiy tavsiya
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#163024]">
                {discoveryTab === 'recommended'
                  ? 'Siz uchun tavsiya etilgan asarlar'
                  : 'Yaqinda ko‘rilgan kitoblar'}
              </h2>
            </div>

            <div className="inline-flex rounded-md border border-[#4A3324]/20 bg-[#F2EBE0]/60 p-1">
              <button
                type="button"
                onClick={() => setDiscoveryTab('recommended')}
                className={`rounded px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  discoveryTab === 'recommended'
                    ? 'bg-[#163024] text-[#FBF8F3]'
                    : 'text-[#4A3324] hover:text-[#163024]'
                }`}
              >
                Tavsiya etilganlar
              </button>
              <button
                type="button"
                onClick={() => setDiscoveryTab('recent')}
                className={`rounded px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  discoveryTab === 'recent'
                    ? 'bg-[#163024] text-[#FBF8F3]'
                    : 'text-[#4A3324] hover:text-[#163024]'
                }`}
              >
                Yaqinda ko‘rilganlar ({recentlyViewedBooks.length})
              </button>
            </div>
          </div>

          {discoveryTab === 'recent' && recentlyViewedBooks.length === 0 ? (
            <div className="mt-8 rounded-lg border border-[#4A3324]/15 bg-[#F2EBE0]/50 p-10 text-center">
              <p className="font-serif text-xl font-medium text-[#163024]">
                Hali birorta kitob sahifasi ko‘rilmagan
              </p>
              <p className="mt-2 text-sm text-[#6A5D52]">
                Katalogdan istalgan asarni oching va u avtomatik ravishda bu yerda saqlanadi.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#163024] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] hover:bg-[#1F4534] cursor-pointer"
              >
                Katalogga o‘tish
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {(discoveryTab === 'recommended'
                ? recommendedBooks
                : recentlyViewedBooks
              ).map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  isWishlisted={wishlistIds.includes(book.id)}
                  onSelectBook={onSelectBook}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onOpenReader={onOpenReader}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
