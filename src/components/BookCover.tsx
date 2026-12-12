import React from 'react';
import { Book, CoverPalette } from '../types/book';
import { CATEGORY_MAP } from '../data/categories';

interface BookCoverProps {
  book: Book;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const PALETTE_STYLES: Record<
  CoverPalette,
  {
    bg: string;
    spine: string;
    text: string;
    subtext: string;
    accent: string;
    border: string;
  }
> = {
  forest: {
    bg: 'bg-[#163024]',
    spine: 'from-[#0E2017] via-[#1C3D2E] to-transparent',
    text: 'text-[#FBF8F3]',
    subtext: 'text-[#D6CBB8]',
    accent: 'text-[#C8A46B]',
    border: 'border-[#C8A46B]/35',
  },
  espresso: {
    bg: 'bg-[#462F20]',
    spine: 'from-[#2D1D13] via-[#5A3D2A] to-transparent',
    text: 'text-[#FBF8F3]',
    subtext: 'text-[#DFD1C2]',
    accent: 'text-[#D4AF7A]',
    border: 'border-[#D4AF7A]/35',
  },
  cream: {
    bg: 'bg-[#EFE6D8]',
    spine: 'from-[#D8CCB8] via-[#F7F1E7] to-transparent',
    text: 'text-[#163024]',
    subtext: 'text-[#5C4A3A]',
    accent: 'text-[#1F4534]',
    border: 'border-[#163024]/25',
  },
  ochre: {
    bg: 'bg-[#7A542E]',
    spine: 'from-[#573A1E] via-[#8F653B] to-transparent',
    text: 'text-[#FBF8F3]',
    subtext: 'text-[#EFE3D2]',
    accent: 'text-[#F3DFC1]',
    border: 'border-[#F3DFC1]/35',
  },
  burgundy: {
    bg: 'bg-[#4E2326]',
    spine: 'from-[#341517] via-[#632D31] to-transparent',
    text: 'text-[#FBF8F3]',
    subtext: 'text-[#E3D1D2]',
    accent: 'text-[#D8B480]',
    border: 'border-[#D8B480]/35',
  },
  slate: {
    bg: 'bg-[#223033]',
    spine: 'from-[#162022] via-[#2D3E42] to-transparent',
    text: 'text-[#FBF8F3]',
    subtext: 'text-[#CBD5D6]',
    accent: 'text-[#CBB082]',
    border: 'border-[#CBB082]/35',
  },
};

function CategoryEngraving({
  motif,
  seed,
  className,
}: {
  motif: string;
  seed: number;
  className?: string;
}) {
  const variant = seed % 3;
  switch (motif) {
    case 'orbit':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="38" stroke="currentColor" strokeWidth="1" opacity="0.65" />
          <ellipse
            cx="60"
            cy="60"
            rx="48"
            ry="18"
            transform={`rotate(${variant === 0 ? -24 : variant === 1 ? 22 : 0} 60 60)`}
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="60" cy="60" r="6" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="94" cy="46" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path d="M26 98V56a34 34 0 0 1 68 0v42" stroke="currentColor" strokeWidth="1.1" />
          <path d="M36 98V58a24 24 0 0 1 48 0v40" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
          <line x1="18" y1="98" x2="102" y2="98" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="60" cy="50" r="5" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="38" stroke="currentColor" strokeWidth="1" />
          <circle cx="60" cy="60" r="28" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
          <polygon points="60,26 67,56 60,94 53,56" stroke="currentColor" strokeWidth="1" />
          <line x1="22" y1="60" x2="98" y2="60" stroke="currentColor" strokeWidth="0.8" />
        </svg>
      );
    case 'column':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <line x1="30" y1="26" x2="90" y2="26" stroke="currentColor" strokeWidth="1.2" />
          <line x1="34" y1="32" x2="86" y2="32" stroke="currentColor" strokeWidth="0.9" />
          <line x1="42" y1="32" x2="42" y2="90" stroke="currentColor" strokeWidth="1" />
          <line x1="54" y1="32" x2="54" y2="90" stroke="currentColor" strokeWidth="0.9" />
          <line x1="66" y1="32" x2="66" y2="90" stroke="currentColor" strokeWidth="0.9" />
          <line x1="78" y1="32" x2="78" y2="90" stroke="currentColor" strokeWidth="1" />
          <line x1="28" y1="90" x2="92" y2="90" stroke="currentColor" strokeWidth="1.2" />
          <line x1="24" y1="96" x2="96" y2="96" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <rect x="28" y="28" width="64" height="64" stroke="currentColor" strokeWidth="1" />
          <rect x="42" y="42" width="36" height="36" stroke="currentColor" strokeWidth="1" />
          <line x1="60" y1="18" x2="60" y2="102" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
          <line x1="18" y1="60" x2="102" y2="60" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
          <circle cx="60" cy="60" r="4" fill="currentColor" />
        </svg>
      );
    case 'pyramid':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <polygon points="60,24 96,90 24,90" stroke="currentColor" strokeWidth="1.1" />
          <polygon points="60,42 82,82 38,82" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
          <line x1="60" y1="24" x2="60" y2="90" stroke="currentColor" strokeWidth="0.8" />
        </svg>
      );
    case 'botanical':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path d="M60 94V30" stroke="currentColor" strokeWidth="1.1" />
          <path d="M60 72C42 70 36 56 36 44C48 44 58 54 60 72Z" stroke="currentColor" strokeWidth="1" />
          <path d="M60 60C78 58 84 44 84 32C72 32 62 42 60 60Z" stroke="currentColor" strokeWidth="1" />
          <circle cx="60" cy="24" r="3" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case 'mind':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <circle cx="52" cy="60" r="24" stroke="currentColor" strokeWidth="1" />
          <circle cx="68" cy="60" r="24" stroke="currentColor" strokeWidth="1" />
          <circle cx="60" cy="60" r="8" stroke="currentColor" strokeWidth="1" opacity="0.75" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <rect x="30" y="26" width="60" height="68" stroke="currentColor" strokeWidth="1" />
          <rect x="36" y="32" width="48" height="56" stroke="currentColor" strokeWidth="0.75" opacity="0.7" />
          <path d="M48 48L60 38L72 48L60 58Z" stroke="currentColor" strokeWidth="1" />
          <line x1="44" y1="70" x2="76" y2="70" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      );
  }
}

export const BookCover: React.FC<BookCoverProps> = ({
  book,
  size = 'md',
  className = '',
}) => {
  const palette = PALETTE_STYLES[book.coverPalette];
  const category = CATEGORY_MAP[book.category];
  const seed = book.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  const titleClasses =
    size === 'lg'
      ? 'text-xl sm:text-2xl leading-snug'
      : size === 'sm'
      ? 'text-xs leading-tight'
      : 'text-sm sm:text-base leading-snug';

  const authorClasses =
    size === 'lg'
      ? 'text-xs sm:text-sm'
      : size === 'sm'
      ? 'text-[10px]'
      : 'text-[11px]';

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-[4px] shadow-[0_12px_28px_-10px_rgba(22,48,36,0.32)] select-none ${palette.bg} ${className}`}
    >
      {/* Optional editorial photography backdrop for showcase titles */}
      {book.editorialPhoto && (
        <>
          <img
            src={book.editorialPhoto}
            alt={`${book.title} — ${book.author}`}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/25" />
        </>
      )}

      {/* Book spine crease and cloth weave effect */}
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r ${palette.spine} opacity-80`}
      />
      <div className="pointer-events-none absolute inset-y-0 left-[14px] w-[1px] bg-black/20" />
      <div className="pointer-events-none absolute inset-y-0 left-[15px] w-[1px] bg-white/10" />

      {/* Inner blind-debossed gold/ink frame */}
      <div
        className={`relative flex h-full flex-col justify-between border ${palette.border} ${
          size === 'sm' ? 'm-2 p-2.5 pl-3.5' : size === 'lg' ? 'm-4 p-5 pl-7' : 'm-3 p-3.5 pl-5'
        }`}
      >
        {/* Top author & year line */}
        <div className="flex items-start justify-between gap-2">
          <span
            className={`${authorClasses} font-medium tracking-wide ${palette.subtext} line-clamp-1`}
          >
            {book.author}
          </span>
          {size !== 'sm' && (
            <span className={`text-[10px] tabular-nums ${palette.accent} shrink-0`}>
              {book.year > 0 ? book.year : `${Math.abs(book.year)} m.a.`}
            </span>
          )}
        </div>

        {/* Center literary engraving & title */}
        <div className="my-auto flex flex-col items-center text-center">
          <CategoryEngraving
            motif={category.motif}
            seed={seed}
            className={`${palette.accent} ${
              size === 'lg' ? 'h-20 w-20 mb-4' : size === 'sm' ? 'h-8 w-8 mb-1.5' : 'h-12 w-12 mb-2.5'
            }`}
          />
          <h4
            className={`font-serif font-semibold tracking-tight ${palette.text} ${titleClasses} line-clamp-3`}
          >
            {book.title}
          </h4>
        </div>

        {/* Bottom imprint */}
        <div className={`border-t ${palette.border} pt-2 flex items-center justify-between`}>
          <span className={`text-[9px] tracking-[0.16em] uppercase ${palette.subtext} truncate`}>
            {category.name}
          </span>
          {size !== 'sm' && (
            <span className={`text-[9px] tracking-[0.14em] uppercase ${palette.accent} shrink-0`}>
              Bookworld
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
