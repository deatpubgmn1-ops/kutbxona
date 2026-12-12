import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Heart,
  ListPlus,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { Book, BookFormat, CategoryId, ReadingList } from '../types/book';
import { CATEGORY_MAP } from '../data/categories';
import { formatUzs } from '../data/books';
import { BookCover } from './BookCover';
import { BookCard } from './BookCard';

interface BookDetailsPageProps {
  book: Book;
  allBooks: Book[];
  wishlistIds: string[];
  readingLists: ReadingList[];
  recentlyViewedIds: string[];
  unlockedDigitalIds: string[];
  onBack: () => void;
  onSelectBook: (bookId: string) => void;
  onFilterByAuthor: (author: string) => void;
  onFilterByCategory: (category: CategoryId) => void;
  onToggleWishlist: (bookId: string) => void;
  onAddToCart: (bookId: string, format: BookFormat) => void;
  onToggleBookInReadingList: (listId: string, bookId: string) => void;
  onOpenReader: (bookId: string) => void;
}

export const BookDetailsPage: React.FC<BookDetailsPageProps> = ({
  book,
  allBooks,
  wishlistIds,
  readingLists,
  recentlyViewedIds,
  unlockedDigitalIds,
  onBack,
  onSelectBook,
  onFilterByAuthor,
  onFilterByCategory,
  onToggleWishlist,
  onAddToCart,
  onToggleBookInReadingList,
  onOpenReader,
}) => {
  const [selectedFormat, setSelectedFormat] = useState<BookFormat>('print');
  const [listMenuOpen, setListMenuOpen] = useState(false);

  const category = CATEGORY_MAP[book.category];
  const isWishlisted = wishlistIds.includes(book.id);
  const isDigitalUnlocked = book.isPublicDomain || unlockedDigitalIds.includes(book.id);
  const activePrice = selectedFormat === 'print' ? book.priceUzs : book.digitalPriceUzs;

  const recommendedBooks = useMemo(() => {
    const sameCategory = allBooks.filter(
      (b) => b.id !== book.id && (b.category === book.category || b.author === book.author)
    );
    return sameCategory.slice(0, 4);
  }, [allBooks, book]);

  const recentlyViewedBooks = useMemo(() => {
    return recentlyViewedIds
      .filter((id) => id !== book.id)
      .map((id) => allBooks.find((b) => b.id === id))
      .filter((b): b is Book => Boolean(b))
      .slice(0, 4);
  }, [allBooks, book.id, recentlyViewedIds]);

  return (
    <main className="bg-[#FBF8F3] py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Back Breadcrumb */}
        <button
          type="button"
          onClick={onBack}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#4A3324] hover:text-[#163024] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Katalogga qaytish</span>
        </button>

        {/* Contiguous PDP Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Sticky Book Cover & Digital Demo Trigger */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-lg border border-[#4A3324]/15 bg-[#F2EBE0]/80 p-8 sm:p-12">
              <BookCover book={book} size="lg" className="mx-auto max-w-[300px]" />
            </div>

            <button
              type="button"
              onClick={() => onOpenReader(book.id)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-md border border-[#163024] bg-[#FBF8F3] px-5 py-3 text-sm font-semibold text-[#163024] hover:bg-[#163024] hover:text-[#FBF8F3] transition-colors cursor-pointer"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>
                {isDigitalUnlocked
                  ? 'Raqamli kutubxonada o‘qish'
                  : 'Bepul raqamli namunani o‘qish'}
              </span>
            </button>
          </div>

          {/* Right Column: Contiguous Purchase & Literary Metadata */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6A5D52]">
              <button
                type="button"
                onClick={() => onFilterByCategory(book.category)}
                className="font-semibold uppercase tracking-[0.1em] text-[#845938] hover:text-[#163024] cursor-pointer"
              >
                {category.name}
              </button>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {book.year > 0 ? `${book.year}-yil` : `Mil. avv. ${Math.abs(book.year)}-yil`}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{book.pages} sahifa</span>
              <span aria-hidden="true">·</span>
              <span>{book.language}</span>
            </div>

            <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#163024] sm:text-4xl">
              {book.title}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
              <button
                type="button"
                onClick={() => onFilterByAuthor(book.author)}
                className="font-medium text-[#4A3324] underline decoration-[#845938]/50 underline-offset-4 hover:text-[#163024] cursor-pointer"
              >
                {book.author}
              </button>
              <span aria-hidden="true" className="text-[#6A5D52]">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#163024] tabular-nums">
                <Star className="h-4 w-4 fill-[#845938] text-[#845938]" aria-hidden="true" />
                <span>{book.rating.toFixed(1)}</span>
                <span className="text-[#6A5D52]">({book.reviewsCount} ta baho)</span>
              </span>
            </div>

            {/* Editorial Description */}
            <div className="mt-6 border-t border-[#4A3324]/15 pt-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6A5D52]">
                Asar haqida
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A3324]">
                {book.description}
              </p>
              <p className="mt-3 text-xs text-[#6A5D52]">
                {book.isPublicDomain
                  ? 'Mualliflik huquqi: Ushbu asar ochiq madaniy meros (Public Domain) toifasiga kiradi.'
                  : 'Mualliflik huquqi: Rasmiy nashriyot litsenziyasi ostida. Raqamli namunada kirish qismi taqdim etilgan.'}
              </p>
            </div>

            {/* Format Selection & Purchase Module */}
            <div className="mt-7 rounded-lg border border-[#4A3324]/15 bg-[#F2EBE0]/55 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6A5D52]">
                Nashr shaklini tanlang
              </p>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setSelectedFormat('print')}
                  className={`flex flex-col items-start rounded-md border p-4 text-left transition-colors cursor-pointer ${
                    selectedFormat === 'print'
                      ? 'border-[#163024] bg-[#FBF8F3]'
                      : 'border-[#4A3324]/20 bg-[#FBF8F3]/60 hover:border-[#4A3324]/40'
                  }`}
                >
                  <span className="text-xs font-medium text-[#6A5D52]">
                    Bosma nashr (Qattiq muqova)
                  </span>
                  <span className="mt-1 text-lg font-semibold text-[#163024] tabular-nums">
                    {formatUzs(book.priceUzs)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedFormat('digital')}
                  className={`flex flex-col items-start rounded-md border p-4 text-left transition-colors cursor-pointer ${
                    selectedFormat === 'digital'
                      ? 'border-[#163024] bg-[#FBF8F3]'
                      : 'border-[#4A3324]/20 bg-[#FBF8F3]/60 hover:border-[#4A3324]/40'
                  }`}
                >
                  <span className="text-xs font-medium text-[#6A5D52]">
                    Elektron kitob (Raqamli kutubxona)
                  </span>
                  <span className="mt-1 text-lg font-semibold text-[#163024] tabular-nums">
                    {formatUzs(book.digitalPriceUzs)}
                  </span>
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#4A3324]/15 pt-5">
                <div>
                  <p className="text-xs text-[#6A5D52]">Tanlangan narx</p>
                  <p className="font-serif text-2xl font-semibold text-[#163024] tabular-nums">
                    {formatUzs(activePrice)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onAddToCart(book.id, selectedFormat)}
                    className="inline-flex items-center gap-2 rounded-md bg-[#163024] px-6 py-3 text-sm font-medium text-[#FBF8F3] hover:bg-[#1F4534] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>Savatga qo‘shish</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(book.id)}
                    className={`inline-flex items-center gap-2 rounded-md border px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isWishlisted
                        ? 'border-[#163024] bg-[#163024] text-[#FBF8F3]'
                        : 'border-[#4A3324]/25 bg-[#FBF8F3] text-[#163024] hover:border-[#163024]'
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{isWishlisted ? 'Saralangan' : 'Saralash'}</span>
                  </button>

                  {/* Reading List Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setListMenuOpen((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded-md border border-[#4A3324]/25 bg-[#FBF8F3] px-4 py-3 text-sm font-medium text-[#163024] hover:border-[#163024] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <ListPlus className="h-4 w-4" aria-hidden="true" />
                      <span>Ro‘yxatga</span>
                    </button>

                    {listMenuOpen && (
                      <div className="absolute right-0 z-20 mt-2 w-60 rounded-md border border-[#4A3324]/20 bg-[#FBF8F3] p-2 shadow-lg">
                        <p className="px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#6A5D52]">
                          O‘qish ro‘yxatlari
                        </p>
                        {readingLists.map((list) => {
                          const inList = list.bookIds.includes(book.id);
                          return (
                            <button
                              key={list.id}
                              type="button"
                              onClick={() => onToggleBookInReadingList(list.id, book.id)}
                              className="flex w-full items-center justify-between rounded px-2.5 py-2 text-left text-sm text-[#163024] hover:bg-[#F2EBE0] cursor-pointer"
                            >
                              <span className="truncate">{list.name}</span>
                              {inList && (
                                <Check className="h-4 w-4 shrink-0 text-[#163024]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Specifications */}
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#4A3324]/15 pt-6 text-sm sm:grid-cols-4">
              <div>
                <dt className="text-xs text-[#6A5D52]">ISBN</dt>
                <dd className="mt-1 font-medium text-[#163024] tabular-nums">{book.isbn}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6A5D52]">Sahifalar soni</dt>
                <dd className="mt-1 font-medium text-[#163024] tabular-nums">{book.pages} bet</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6A5D52]">Nashr yili</dt>
                <dd className="mt-1 font-medium text-[#163024] tabular-nums">
                  {book.year > 0 ? book.year : `${Math.abs(book.year)} m.a.`}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6A5D52]">Mavjudligi</dt>
                <dd className="mt-1 font-medium text-[#163024]">Sotuvda mavjud</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Recommended Books */}
        <section className="mt-16 border-t border-[#4A3324]/15 pt-12">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#845938]">
            O‘xshash yo‘nalish
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#163024] sm:text-3xl">
            Tavsiya etilgan kitoblar
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recommendedBooks.map((rec) => (
              <BookCard
                key={rec.id}
                book={rec}
                isWishlisted={wishlistIds.includes(rec.id)}
                onSelectBook={onSelectBook}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onOpenReader={onOpenReader}
              />
            ))}
          </div>
        </section>

        {/* Recently Viewed */}
        {recentlyViewedBooks.length > 0 && (
          <section className="mt-14 border-t border-[#4A3324]/15 pt-12">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#845938]">
              Tarix
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#163024] sm:text-3xl">
              Yaqinda ko‘rilganlar
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {recentlyViewedBooks.map((rec) => (
                <BookCard
                  key={rec.id}
                  book={rec}
                  isWishlisted={wishlistIds.includes(rec.id)}
                  onSelectBook={onSelectBook}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onOpenReader={onOpenReader}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};
