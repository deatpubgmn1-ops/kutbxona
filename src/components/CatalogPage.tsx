import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { Book, BookFormat, CategoryId } from '../types/book';
import { CATEGORIES } from '../data/categories';
import { ALL_AUTHORS } from '../data/books';
import { BookCard } from './BookCard';

export type PriceFilterId = 'all' | 'under-60' | '60-100' | 'over-100' | 'custom';
export type SortOptionId = 'popular' | 'rating' | 'price-asc' | 'price-desc' | 'year-desc';

interface CatalogPageProps {
  books: Book[];
  wishlistIds: string[];
  initialSearchQuery: string;
  initialCategory: 'all' | CategoryId;
  initialAuthor: string;
  onSearchChange: (q: string) => void;
  onCategoryChange: (c: 'all' | CategoryId) => void;
  onAuthorChange: (a: string) => void;
  onSelectBook: (bookId: string) => void;
  onToggleWishlist: (bookId: string) => void;
  onAddToCart: (bookId: string, format: BookFormat) => void;
  onOpenReader: (bookId: string) => void;
}

const ITEMS_PER_PAGE = 24;

export const CatalogPage: React.FC<CatalogPageProps> = ({
  books,
  wishlistIds,
  initialSearchQuery,
  initialCategory,
  initialAuthor,
  onSearchChange,
  onCategoryChange,
  onAuthorChange,
  onSelectBook,
  onToggleWishlist,
  onAddToCart,
  onOpenReader,
}) => {
  const [priceFilter, setPriceFilter] = useState<PriceFilterId>('all');
  const [customMin, setCustomMin] = useState('');
  const [customMax, setCustomMax] = useState('');
  const [sortBy, setSortBy] = useState<SortOptionId>('popular');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [initialSearchQuery, initialCategory, initialAuthor, priceFilter, customMin, customMax, sortBy]);

  const filteredBooks = useMemo(() => {
    const q = initialSearchQuery.trim().toLowerCase();
    const minVal = customMin ? Number(customMin) : 0;
    const maxVal = customMax ? Number(customMax) : Infinity;

    const result = books.filter((book) => {
      if (initialCategory !== 'all' && book.category !== initialCategory) {
        return false;
      }
      if (initialAuthor !== 'all' && book.author !== initialAuthor) {
        return false;
      }
      if (q) {
        const hay = `${book.title} ${book.author} ${book.description} ${book.isbn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (priceFilter === 'under-60' && book.priceUzs >= 60000) return false;
      if (priceFilter === '60-100' && (book.priceUzs < 60000 || book.priceUzs > 100000)) return false;
      if (priceFilter === 'over-100' && book.priceUzs <= 100000) return false;
      if (priceFilter === 'custom') {
        if (book.priceUzs < minVal || book.priceUzs > maxVal) return false;
      }
      return true;
    });

    return result.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
        case 'price-asc':
          return a.priceUzs - b.priceUzs;
        case 'price-desc':
          return b.priceUzs - a.priceUzs;
        case 'year-desc':
          return b.year - a.year;
        default:
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.reviewsCount - a.reviewsCount;
      }
    });
  }, [books, initialSearchQuery, initialCategory, initialAuthor, priceFilter, customMin, customMax, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / ITEMS_PER_PAGE));
  const paginatedBooks = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredBooks.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredBooks, currentPage]);

  const hasActiveFilters =
    initialSearchQuery !== '' ||
    initialCategory !== 'all' ||
    initialAuthor !== 'all' ||
    priceFilter !== 'all';

  const resetAllFilters = () => {
    onSearchChange('');
    onCategoryChange('all');
    onAuthorChange('all');
    setPriceFilter('all');
    setCustomMin('');
    setCustomMax('');
    setSortBy('popular');
  };

  return (
    <main className="min-h-[75vh] bg-[#FBF8F3] py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Catalog Header */}
        <div className="border-b border-[#4A3324]/15 pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#845938]">
            To‘liq kitob javoni
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-[#163024] sm:text-4xl">
                Kitoblar katalogi
              </h1>
              <p className="mt-2 text-sm text-[#4A3324]">
                12 ta yo‘nalish bo‘yicha {books.length} ta sara asar — janr, muallif va narx
                bo‘yicha tezkor saralash.
              </p>
            </div>
            <p className="text-sm font-medium text-[#163024] tabular-nums">
              Topildi: {filteredBooks.length} ta kitob
            </p>
          </div>

          {/* Search & Primary Filter Toolbar */}
          <div className="mt-7 grid grid-cols-1 gap-3 md:grid-cols-12">
            {/* Search Input */}
            <div className="relative md:col-span-5">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6A5D52]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={initialSearchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Kitob nomi, muallif yoki ISBN bo‘yicha qidirish..."
                aria-label="Katalogdan qidirish"
                className="h-11 w-full rounded-md border border-[#4A3324]/25 bg-white/85 pl-10 pr-4 text-sm text-[#163024] placeholder:text-[#6A5D52] focus:border-[#163024] focus:outline-none focus:ring-1 focus:ring-[#163024]"
              />
            </div>

            {/* Author Filter */}
            <div className="md:col-span-3">
              <select
                value={initialAuthor}
                onChange={(e) => onAuthorChange(e.target.value)}
                aria-label="Muallif bo'yicha saralash"
                className="h-11 w-full rounded-md border border-[#4A3324]/25 bg-white/85 px-3 text-sm text-[#163024] focus:border-[#163024] focus:outline-none focus:ring-1 focus:ring-[#163024]"
              >
                <option value="all">Barcha mualliflar ({ALL_AUTHORS.length})</option>
                {ALL_AUTHORS.map((author) => (
                  <option key={author} value={author}>
                    {author}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="md:col-span-2">
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as PriceFilterId)}
                aria-label="Narx bo'yicha saralash"
                className="h-11 w-full rounded-md border border-[#4A3324]/25 bg-white/85 px-3 text-sm text-[#163024] focus:border-[#163024] focus:outline-none focus:ring-1 focus:ring-[#163024]"
              >
                <option value="all">Barcha narxlar</option>
                <option value="under-60">60 000 so‘mgacha</option>
                <option value="60-100">60 000 – 100 000 so‘m</option>
                <option value="over-100">100 000 so‘mdan yuqori</option>
                <option value="custom">Oraliq kiritish...</option>
              </select>
            </div>

            {/* Sort Select */}
            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOptionId)}
                aria-label="Tartiblash"
                className="h-11 w-full rounded-md border border-[#4A3324]/25 bg-white/85 px-3 text-sm text-[#163024] focus:border-[#163024] focus:outline-none focus:ring-1 focus:ring-[#163024]"
              >
                <option value="popular">Ommabop</option>
                <option value="rating">Eng yuqori reyting</option>
                <option value="price-asc">Arzondan qimmatga</option>
                <option value="price-desc">Qimmatdan arzonga</option>
                <option value="year-desc">Yil: yangidan eskiga</option>
              </select>
            </div>
          </div>

          {/* Custom Price Inputs */}
          {priceFilter === 'custom' && (
            <div className="mt-3 flex flex-wrap items-center gap-3 rounded-md border border-[#4A3324]/15 bg-[#F2EBE0]/60 p-3 text-sm">
              <SlidersHorizontal className="h-4 w-4 text-[#845938]" aria-hidden="true" />
              <span className="font-medium text-[#163024]">Narx oralig‘i (so‘m):</span>
              <input
                type="number"
                min={0}
                step={5000}
                value={customMin}
                onChange={(e) => setCustomMin(e.target.value)}
                placeholder="Dan (masalan 40000)"
                className="h-9 w-40 rounded border border-[#4A3324]/25 bg-white px-2.5 text-sm tabular-nums text-[#163024]"
              />
              <span className="text-[#6A5D52]">—</span>
              <input
                type="number"
                min={0}
                step={5000}
                value={customMax}
                onChange={(e) => setCustomMax(e.target.value)}
                placeholder="Gacha (masalan 120000)"
                className="h-9 w-40 rounded border border-[#4A3324]/25 bg-white px-2.5 text-sm tabular-nums text-[#163024]"
              />
            </div>
          )}

          {/* Genre / Category Filter Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onCategoryChange('all')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                initialCategory === 'all'
                  ? 'bg-[#163024] text-[#FBF8F3]'
                  : 'border border-[#4A3324]/20 bg-[#F2EBE0]/50 text-[#4A3324] hover:border-[#163024]'
              }`}
            >
              Barchasi ({books.length})
            </button>
            {CATEGORIES.map((cat) => {
              const active = initialCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#163024] text-[#FBF8F3]'
                      : 'border border-[#4A3324]/20 bg-[#F2EBE0]/50 text-[#4A3324] hover:border-[#163024]'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#845938] hover:text-[#163024] transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Filtrlarni tozalash</span>
              </button>
            )}
          </div>
        </div>

        {/* Results Grid */}
        {paginatedBooks.length === 0 ? (
          <div className="my-12 rounded-lg border border-[#4A3324]/15 bg-[#F2EBE0]/50 p-12 text-center">
            <h2 className="font-serif text-2xl font-semibold text-[#163024]">
              Mos keluvchi kitoblar topilmadi
            </h2>
            <p className="mt-2 text-sm text-[#6A5D52]">
              Qidiruv so‘zini o‘zgartiring yoki filtrlarni tozalab qayta urinib ko‘ring.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#163024] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] hover:bg-[#1F4534] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Barcha kitoblarni ko‘rsatish</span>
            </button>
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {paginatedBooks.map((book) => (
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

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="Katalog sahifalari"
                className="mt-12 flex items-center justify-center gap-2 border-t border-[#4A3324]/15 pt-8"
              >
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex h-10 items-center gap-1 rounded-md border border-[#4A3324]/20 px-3 text-sm text-[#163024] disabled:opacity-40 hover:border-[#163024] cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Oldingi</span>
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => {
                        setCurrentPage(page);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`h-10 w-10 rounded-md text-sm font-medium tabular-nums transition-colors cursor-pointer ${
                        page === currentPage
                          ? 'bg-[#163024] text-[#FBF8F3]'
                          : 'border border-[#4A3324]/15 text-[#4A3324] hover:border-[#163024]'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex h-10 items-center gap-1 rounded-md border border-[#4A3324]/20 px-3 text-sm text-[#163024] disabled:opacity-40 hover:border-[#163024] cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Keyingi</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </main>
  );
};
