import React from 'react';
import { BookOpen, Heart, ShoppingBag, Star } from 'lucide-react';
import { Book, BookFormat } from '../types/book';
import { CATEGORY_MAP } from '../data/categories';
import { formatUzs } from '../data/books';
import { BookCover } from './BookCover';

interface BookCardProps {
  book: Book;
  isWishlisted: boolean;
  onSelectBook: (bookId: string) => void;
  onToggleWishlist: (bookId: string) => void;
  onAddToCart: (bookId: string, format: BookFormat) => void;
  onOpenReader: (bookId: string) => void;
}

export const BookCard: React.FC<BookCardProps> = ({
  book,
  isWishlisted,
  onSelectBook,
  onToggleWishlist,
  onAddToCart,
  onOpenReader,
}) => {
  const category = CATEGORY_MAP[book.category];

  return (
    <article className="group flex h-full flex-col rounded-lg border border-[#4A3324]/12 bg-[#FBF8F3] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4A3324]/28 hover:shadow-[0_14px_30px_-14px_rgba(22,48,36,0.2)]">
      {/* Cover Frame */}
      <div className="relative mb-4 rounded-md bg-[#F2EBE0] p-4 sm:p-5">
        <button
          type="button"
          onClick={() => onSelectBook(book.id)}
          className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163024] rounded-sm"
          aria-label={`${book.title} tafsilotlarini ko'rish`}
        >
          <BookCover book={book} size="md" className="mx-auto max-w-[190px]" />
        </button>

        {/* Wishlist Heart Affordance */}
        <button
          type="button"
          onClick={() => onToggleWishlist(book.id)}
          aria-label={
            isWishlisted
              ? `${book.title} ni saralanganlardan olib tashlash`
              : `${book.title} ni saralanganlarga qo'shish`
          }
          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163024] ${
            isWishlisted
              ? 'border-[#163024] bg-[#163024] text-[#FBF8F3]'
              : 'border-[#4A3324]/15 bg-[#FBF8F3]/90 text-[#4A3324] hover:border-[#163024] hover:text-[#163024]'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Unboxed Clean Metadata */}
      <div className="mb-1.5 flex items-center gap-2 text-xs text-[#6A5D52]">
        <span className="uppercase tracking-[0.08em] font-medium truncate">
          {category.name}
        </span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums shrink-0">
          {book.year > 0 ? book.year : `${Math.abs(book.year)} m.a.`}
        </span>
      </div>

      {/* Title & Author */}
      <h3 className="font-serif text-lg font-semibold leading-snug text-[#163024] line-clamp-2">
        <button
          type="button"
          onClick={() => onSelectBook(book.id)}
          className="text-left hover:text-[#4A3324] transition-colors cursor-pointer"
        >
          {book.title}
        </button>
      </h3>
      <p className="mt-1 text-sm text-[#4A3324] line-clamp-1">{book.author}</p>

      {/* Rating & Price Baseline */}
      <div className="mt-auto pt-4">
        <div className="mb-3 flex items-center justify-between gap-2 border-t border-[#4A3324]/10 pt-3">
          <span className="text-[15px] font-semibold text-[#163024] tabular-nums">
            {formatUzs(book.priceUzs)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4A3324] tabular-nums">
            <Star className="h-3.5 w-3.5 fill-[#845938] text-[#845938]" aria-hidden="true" />
            <span>{book.rating.toFixed(1)}</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAddToCart(book.id, 'print')}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#163024] px-3 py-2 text-xs font-medium text-[#FBF8F3] hover:bg-[#1F4534] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163024]"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Savatga</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenReader(book.id)}
            title="Raqamli namunani o'qish"
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#4A3324]/25 bg-[#F2EBE0]/60 px-3 py-2 text-xs font-medium text-[#163024] hover:border-[#163024] hover:bg-[#F2EBE0] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163024]"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Namuna</span>
          </button>
        </div>
      </div>
    </article>
  );
};
