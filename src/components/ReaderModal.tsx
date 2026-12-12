import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Type,
  X,
} from 'lucide-react';
import { Book, BookFormat, ReadingProgress } from '../types/book';
import { getBookExcerpt } from '../data/excerpts';
import { CATEGORY_MAP } from '../data/categories';
import { formatUzs } from '../data/books';

interface ReaderModalProps {
  book: Book | null;
  progress?: ReadingProgress;
  isUnlocked: boolean;
  onClose: () => void;
  onUpdateProgress: (bookId: string, page: number, totalPages: number) => void;
  onToggleBookmark: (bookId: string, page: number, totalPages: number) => void;
  onAddToCart: (bookId: string, format: BookFormat) => void;
}

type ReaderTheme = 'cream' | 'forest' | 'light';

export const ReaderModal: React.FC<ReaderModalProps> = ({
  book,
  progress,
  isUnlocked,
  onClose,
  onUpdateProgress,
  onToggleBookmark,
  onAddToCart,
}) => {
  const [theme, setTheme] = useState<ReaderTheme>('cream');
  const [fontSize, setFontSize] = useState<number>(18);
  const [useSerif, setUseSerif] = useState<boolean>(true);
  const [pageIdx, setPageIdx] = useState<number>(0);

  useEffect(() => {
    if (book) {
      setPageIdx(progress?.currentPage ?? 0);
    }
  }, [book?.id]);

  useEffect(() => {
    if (!book) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [book, onClose]);

  if (!book) return null;

  const excerpt = getBookExcerpt(book);
  const totalPages = excerpt.pages.length;
  const safePageIdx = Math.min(pageIdx, totalPages - 1);
  const activePage = excerpt.pages[safePageIdx];
  const category = CATEGORY_MAP[book.category];
  const isBookmarked = progress?.bookmarkedPages.includes(safePageIdx) ?? false;

  const goToPage = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(totalPages - 1, nextIdx));
    setPageIdx(clamped);
    onUpdateProgress(book.id, clamped, totalPages);
  };

  const themeClasses: Record<
    ReaderTheme,
    { bg: string; text: string; muted: string; border: string; surface: string }
  > = {
    cream: {
      bg: 'bg-[#F7F1E5]',
      text: 'text-[#1E2B23]',
      muted: 'text-[#6A5D52]',
      border: 'border-[#4A3324]/15',
      surface: 'bg-[#EFE6D5]',
    },
    forest: {
      bg: 'bg-[#12241B]',
      text: 'text-[#EFE8DC]',
      muted: 'text-[#B8AF9E]',
      border: 'border-white/15',
      surface: 'bg-[#1A3327]',
    },
    light: {
      bg: 'bg-[#FFFFFF]',
      text: 'text-[#18181B]',
      muted: 'text-[#52525B]',
      border: 'border-zinc-200',
      surface: 'bg-zinc-100',
    },
  };

  const t = themeClasses[theme];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${book.title} — Raqamli mutolaa`}
      className={`fixed inset-0 z-50 flex flex-col ${t.bg} ${t.text} transition-colors duration-200`}
    >
      {/* Top Reader Toolbar */}
      <header className={`border-b ${t.border} px-4 py-3 sm:px-8`}>
        <div className="mx-auto flex max-w-[1024px] items-center justify-between gap-4">
          <div className="min-w-0">
            <p className={`text-xs truncate ${t.muted}`}>
              {category.name} · {book.author}
            </p>
            <h2 className="font-serif text-base sm:text-lg font-semibold truncate">
              {book.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Theme Selector */}
            <div className={`hidden sm:flex items-center rounded-md border ${t.border} p-0.5`}>
              <button
                type="button"
                onClick={() => setTheme('cream')}
                className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
                  theme === 'cream' ? 'bg-[#163024] text-[#FBF8F3]' : t.muted
                }`}
              >
                Krem
              </button>
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
                  theme === 'light' ? 'bg-[#163024] text-[#FBF8F3]' : t.muted
                }`}
              >
                Oq
              </button>
              <button
                type="button"
                onClick={() => setTheme('forest')}
                className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
                  theme === 'forest' ? 'bg-[#FBF8F3] text-[#163024]' : t.muted
                }`}
              >
                Tungi
              </button>
            </div>

            {/* Font Controls */}
            <div className={`flex items-center rounded-md border ${t.border} px-1.5 py-1 gap-1`}>
              <button
                type="button"
                onClick={() => setFontSize((s) => Math.max(15, s - 2))}
                aria-label="Shriftni kichiklashtirish"
                className="px-1.5 text-xs font-semibold hover:opacity-75 cursor-pointer"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontSize((s) => Math.min(24, s + 2))}
                aria-label="Shriftni kattalashtirish"
                className="px-1.5 text-sm font-semibold hover:opacity-75 cursor-pointer"
              >
                A+
              </button>
              <button
                type="button"
                onClick={() => setUseSerif((s) => !s)}
                aria-label="Shrift turini almashtirish"
                title={useSerif ? 'Sans shriftga o‘tish' : 'Serif shriftga o‘tish'}
                className="border-l border-current/20 pl-2 pr-1 text-xs cursor-pointer"
              >
                <Type className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Bookmark */}
            <button
              type="button"
              onClick={() => onToggleBookmark(book.id, safePageIdx, totalPages)}
              aria-label={isBookmarked ? 'Xatcho‘pni olib tashlash' : 'Xatcho‘p qo‘yish'}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                isBookmarked
                  ? 'border-[#845938] bg-[#845938] text-[#FBF8F3]'
                  : `${t.border} hover:opacity-80`
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
              <span className="hidden md:inline">
                {isBookmarked ? 'Saqlangan' : 'Xatcho‘p'}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="O‘qish oynasini yopish"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-md border ${t.border} hover:opacity-75 cursor-pointer`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Reading Canvas */}
      <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-8 sm:py-12">
        <article className="mx-auto max-w-[680px]">
          {/* Copyright / Preview Notice */}
          <div className={`mb-8 rounded-md border ${t.border} ${t.surface} px-4 py-3 text-xs leading-relaxed ${t.muted}`}>
            {excerpt.noticeText}
          </div>

          <h3 className="font-serif text-2xl font-semibold sm:text-3xl">
            {activePage.chapterTitle}
          </h3>

          <div
            style={{ fontSize: `${fontSize}px`, lineHeight: 1.8 }}
            className={`mt-6 space-y-5 ${useSerif ? 'font-serif' : 'font-sans'}`}
          >
            {activePage.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Purchase CTA on last page if copyrighted preview */}
          {safePageIdx === totalPages - 1 && !isUnlocked && (
            <div className={`mt-10 rounded-lg border ${t.border} ${t.surface} p-6`}>
              <p className="font-serif text-xl font-semibold">
                Asarning to‘liq nashrini mutolaa qiling
              </p>
              <p className={`mt-2 text-sm ${t.muted}`}>
                Raqamli nashrni xarid qilganingizdan so‘ng kitobning barcha {book.pages} sahifasi
                kutubxonangizda darhol ochiladi.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(book.id, 'digital');
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 rounded-md bg-[#163024] px-4 py-2.5 text-xs font-medium text-[#FBF8F3] hover:bg-[#1F4534] cursor-pointer"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Elektron nusxa — {formatUzs(book.digitalPriceUzs)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(book.id, 'print');
                    onClose();
                  }}
                  className={`inline-flex items-center gap-2 rounded-md border ${t.border} px-4 py-2.5 text-xs font-medium hover:opacity-80 cursor-pointer`}
                >
                  <span>Bosma nashr — {formatUzs(book.priceUzs)}</span>
                </button>
              </div>
            </div>
          )}
        </article>
      </div>

      {/* Bottom Page Navigation */}
      <footer className={`border-t ${t.border} px-4 py-3 sm:px-8`}>
        <div className="mx-auto flex max-w-[680px] items-center justify-between gap-4">
          <button
            type="button"
            disabled={safePageIdx === 0}
            onClick={() => goToPage(safePageIdx - 1)}
            className={`inline-flex items-center gap-1.5 rounded-md border ${t.border} px-3.5 py-2 text-xs font-medium disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed`}
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Oldingi sahifa</span>
          </button>

          <div className="text-center">
            <p className={`text-xs font-medium tabular-nums ${t.muted}`}>
              Sahifa {safePageIdx + 1} / {totalPages}
            </p>
            <div className="mt-1.5 h-1 w-32 overflow-hidden rounded-full bg-current/15">
              <div
                className="h-full bg-[#845938] transition-all duration-200"
                style={{ width: `${((safePageIdx + 1) / totalPages) * 100}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            disabled={safePageIdx === totalPages - 1}
            onClick={() => goToPage(safePageIdx + 1)}
            className={`inline-flex items-center gap-1.5 rounded-md border ${t.border} px-3.5 py-2 text-xs font-medium disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed`}
          >
            <span>Keyingi sahifa</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
