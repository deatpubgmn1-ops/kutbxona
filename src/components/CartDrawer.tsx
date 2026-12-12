import React from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Book, BookFormat, CartItem } from '../types/book';
import { formatUzs } from '../data/books';
import { BookCover } from './BookCover';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  booksById: Record<string, Book>;
  onClose: () => void;
  onUpdateQuantity: (bookId: string, format: BookFormat, delta: number) => void;
  onRemoveItem: (bookId: string, format: BookFormat) => void;
  onProceedToCheckout: () => void;
  onGoToCatalog: () => void;
}

const FREE_DELIVERY_THRESHOLD = 300000;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  booksById,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onGoToCatalog,
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => {
    const book = booksById[item.bookId];
    if (!book) return sum;
    const price = item.format === 'print' ? book.priceUzs : book.digitalPriceUzs;
    return sum + price * item.quantity;
  }, 0);

  const hasPrintItems = items.some((i) => i.format === 'print');
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#163024]/45 backdrop-blur-[2px]">
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#4A3324]/15 bg-[#FBF8F3] shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Xarid savati"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#4A3324]/15 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#163024]" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-[#163024]">
              Xarid savati
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Savatni yopish"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#4A3324]/20 text-[#163024] hover:bg-[#F2EBE0] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {items.length > 0 && hasPrintItems && (
          <div className="border-b border-[#4A3324]/12 bg-[#F2EBE0]/65 px-6 py-3">
            <p className="text-xs text-[#4A3324]">
              {remainingForFree === 0
                ? 'Tabriklaymiz! Buyurtmangiz uchun yetkazib berish bepul.'
                : `Bepul yetkazib berish uchun yana ${formatUzs(remainingForFree)} lik xarid qiling.`}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#4A3324]/15">
              <div
                className="h-full bg-[#163024] transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-10 w-10 text-[#845938]/70" aria-hidden="true" />
              <p className="mt-4 font-serif text-xl font-semibold text-[#163024]">
                Savatingiz hozircha bo‘sh
              </p>
              <p className="mt-2 text-sm text-[#6A5D52] max-w-xs">
                Katalogdan o‘zingizga yoqqan bosma yoki elektron kitoblarni tanlang.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToCatalog();
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#163024] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] hover:bg-[#1F4534] cursor-pointer"
              >
                <span>Katalogga o‘tish</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#4A3324]/12">
              {items.map((item) => {
                const book = booksById[item.bookId];
                if (!book) return null;
                const unitPrice =
                  item.format === 'print' ? book.priceUzs : book.digitalPriceUzs;

                return (
                  <li key={`${item.bookId}-${item.format}`} className="flex gap-4 py-4">
                    <div className="w-16 shrink-0">
                      <BookCover book={book} size="sm" />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-serif text-sm font-semibold text-[#163024] line-clamp-2">
                            {book.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#6A5D52] truncate">
                            {book.author} ·{' '}
                            {item.format === 'print' ? 'Bosma nashr' : 'Elektron kitob'}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.bookId, item.format)}
                          aria-label={`${book.title} ni savatdan olib tashlash`}
                          className="text-[#6A5D52] hover:text-[#4E2326] p-1 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded border border-[#4A3324]/20 bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.bookId, item.format, -1)}
                            aria-label="Miqdorni kamaytirish"
                            className="p-1.5 text-[#163024] hover:bg-[#F2EBE0] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums text-[#163024]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.bookId, item.format, 1)}
                            aria-label="Miqdorni oshirish"
                            className="p-1.5 text-[#163024] hover:bg-[#F2EBE0] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#163024] tabular-nums">
                          {formatUzs(unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && (
          <div className="border-t border-[#4A3324]/15 bg-[#F2EBE0]/65 px-6 py-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#4A3324]">Jami summa</span>
              <span className="font-serif text-xl font-semibold text-[#163024] tabular-nums">
                {formatUzs(subtotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#163024] px-5 py-3 text-sm font-medium text-[#FBF8F3] hover:bg-[#1F4534] transition-colors cursor-pointer"
            >
              <span>Buyurtmani rasmiylashtirish</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
