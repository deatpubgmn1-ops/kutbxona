import React, { useMemo } from 'react';
import { ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { Book, BookFormat, PageView } from '../types/book';
import { BookCard } from './BookCard';

interface WishlistPageProps {
  books: Book[];
  wishlistIds: string[];
  onNavigate: (page: PageView) => void;
  onSelectBook: (bookId: string) => void;
  onToggleWishlist: (bookId: string) => void;
  onAddToCart: (bookId: string, format: BookFormat) => void;
  onOpenReader: (bookId: string) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({
  books,
  wishlistIds,
  onNavigate,
  onSelectBook,
  onToggleWishlist,
  onAddToCart,
  onOpenReader,
}) => {
  const wishlistedBooks = useMemo(
    () => books.filter((b) => wishlistIds.includes(b.id)),
    [books, wishlistIds]
  );

  const handleMoveAllToCart = () => {
    wishlistedBooks.forEach((book) => onAddToCart(book.id, 'print'));
  };

  return (
    <main className="min-h-[75vh] bg-[#FBF8F3] py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#4A3324]/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#845938]">
              Shaxsiy tanlov
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-[#163024] sm:text-4xl">
              Saralangan kitoblar ({wishlistedBooks.length})
            </h1>
            <p className="mt-2 text-sm text-[#4A3324]">
              Yoqtirgan asarlaringizni saqlab qo‘ying va istalgan vaqtda savatga o‘tkazing.
            </p>
          </div>

          {wishlistedBooks.length > 0 && (
            <button
              type="button"
              onClick={handleMoveAllToCart}
              className="inline-flex items-center gap-2 rounded-md bg-[#163024] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] hover:bg-[#1F4534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Barchasini savatga qo‘shish</span>
            </button>
          )}
        </div>

        {wishlistedBooks.length === 0 ? (
          <div className="my-12 rounded-lg border border-[#4A3324]/15 bg-[#F2EBE0]/50 p-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#4A3324]/20 bg-[#FBF8F3] text-[#845938]">
              <Heart className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#163024]">
              Saralanganlar ro‘yxati bo‘sh
            </h2>
            <p className="mt-2 text-sm text-[#6A5D52]">
              Kitob kartalaridagi yurakcha belgisini bosib, o‘zingizga ma’qul asarlarni
              saqlashingiz mumkin.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#163024] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] hover:bg-[#1F4534] cursor-pointer"
            >
              <span>Katalogga o‘tish</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistedBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isWishlisted={true}
                onSelectBook={onSelectBook}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onOpenReader={onOpenReader}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
