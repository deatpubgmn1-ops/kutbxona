/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BOOKS, BOOKS_BY_ID } from './data/books';
import {
  BookFormat,
  CartItem,
  CategoryId,
  OrderReceipt,
  PageView,
  ReadingList,
  ReadingProgress,
} from './types/book';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { CatalogPage } from './components/CatalogPage';
import { BookDetailsPage } from './components/BookDetailsPage';
import { DigitalLibraryPage } from './components/DigitalLibraryPage';
import { WishlistPage } from './components/WishlistPage';
import { CheckoutPage } from './components/CheckoutPage';
import { CartDrawer } from './components/CartDrawer';
import { ReaderModal } from './components/ReaderModal';

const STORAGE_KEYS = {
  cart: 'bookworld_cart_v1',
  wishlist: 'bookworld_wishlist_v1',
  lists: 'bookworld_reading_lists_v1',
  progress: 'bookworld_reading_progress_v1',
  recent: 'bookworld_recently_viewed_v1',
  unlocked: 'bookworld_unlocked_digital_v1',
  lastOrder: 'bookworld_last_order_v1',
};

const DEFAULT_READING_LISTS: ReadingList[] = [
  {
    id: 'reading',
    name: 'Hozir o‘qilmoqda',
    description: 'Ayni kunlarda mutolaa qilayotgan kitoblaringiz',
    bookIds: ['lit-2', 'phi-1'],
    isDefault: true,
  },
  {
    id: 'later',
    name: 'Keyinroq o‘qish',
    description: 'Kelgusi mutolaa uchun rejalashtirilgan asarlar',
    bookIds: ['his-1', 'sci-1', 'dev-1'],
    isDefault: true,
  },
  {
    id: 'finished',
    name: 'O‘qib bo‘lingan',
    description: 'Mutolaasi yakunlangan sara kitoblar',
    bookIds: ['lit-1'],
    isDefault: true,
  },
];

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedBookId, setSelectedBookId] = useState<string>('lit-2');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategoryId>('all');
  const [selectedAuthor, setSelectedAuthor] = useState<string>('all');

  const [cart, setCart] = useState<CartItem[]>(() => readJson(STORAGE_KEYS.cart, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readJson(STORAGE_KEYS.wishlist, ['lit-2', 'fic-1', 'phi-1'])
  );
  const [readingLists, setReadingLists] = useState<ReadingList[]>(() =>
    readJson(STORAGE_KEYS.lists, DEFAULT_READING_LISTS)
  );
  const [readingProgress, setReadingProgress] = useState<Record<string, ReadingProgress>>(() =>
    readJson(STORAGE_KEYS.progress, {})
  );
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    readJson(STORAGE_KEYS.recent, [])
  );
  const [unlockedDigitalIds, setUnlockedDigitalIds] = useState<string[]>(() =>
    readJson(STORAGE_KEYS.unlocked, [])
  );
  const [lastOrder, setLastOrder] = useState<OrderReceipt | null>(() =>
    readJson(STORAGE_KEYS.lastOrder, null)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [readerBookId, setReaderBookId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Sync persistent state to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
      window.localStorage.setItem(STORAGE_KEYS.lists, JSON.stringify(readingLists));
      window.localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(readingProgress));
      window.localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentlyViewedIds));
      window.localStorage.setItem(STORAGE_KEYS.unlocked, JSON.stringify(unlockedDigitalIds));
      if (lastOrder) {
        window.localStorage.setItem(STORAGE_KEYS.lastOrder, JSON.stringify(lastOrder));
      }
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [cart, wishlistIds, readingLists, readingProgress, recentlyViewedIds, unlockedDigitalIds, lastOrder]);

  // Toast auto-dismiss
  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
  }, []);

  const navigateTo = useCallback((page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectBook = useCallback((bookId: string) => {
    setSelectedBookId(bookId);
    setCurrentPage('details');
    setRecentlyViewedIds((prev) => [bookId, ...prev.filter((id) => id !== bookId)].slice(0, 12));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSearchCatalog = useCallback((query: string) => {
    setSearchQuery(query);
    setSelectedCategory('all');
    setSelectedAuthor('all');
    setCurrentPage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectCategory = useCallback((category: CategoryId) => {
    setSelectedCategory(category);
    setSelectedAuthor('all');
    setCurrentPage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleFilterByAuthor = useCallback((author: string) => {
    setSelectedAuthor(author);
    setSelectedCategory('all');
    setSearchQuery('');
    setCurrentPage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleWishlist = useCallback(
    (bookId: string) => {
      const book = BOOKS_BY_ID[bookId];
      setWishlistIds((prev) => {
        const exists = prev.includes(bookId);
        if (book) {
          showToast(
            exists
              ? `«${book.title}» saralanganlardan olib tashlandi`
              : `«${book.title}» saralanganlarga qo‘shildi`
          );
        }
        return exists ? prev.filter((id) => id !== bookId) : [bookId, ...prev];
      });
    },
    [showToast]
  );

  const handleAddToCart = useCallback(
    (bookId: string, format: BookFormat) => {
      const book = BOOKS_BY_ID[bookId];
      setCart((prev) => {
        const existingIdx = prev.findIndex(
          (item) => item.bookId === bookId && item.format === format
        );
        if (existingIdx >= 0) {
          const updated = [...prev];
          updated[existingIdx] = {
            ...updated[existingIdx],
            quantity: updated[existingIdx].quantity + 1,
          };
          return updated;
        }
        return [...prev, { bookId, format, quantity: 1 }];
      });
      if (book) {
        showToast(
          `«${book.title}» (${format === 'print' ? 'bosma' : 'elektron'}) savatga qo‘shildi`
        );
      }
    },
    [showToast]
  );

  const handleUpdateCartQuantity = useCallback(
    (bookId: string, format: BookFormat, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.bookId === bookId && item.format === format
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleRemoveCartItem = useCallback((bookId: string, format: BookFormat) => {
    setCart((prev) =>
      prev.filter((item) => !(item.bookId === bookId && item.format === format))
    );
  }, []);

  const handlePlaceOrder = useCallback(
    (receipt: OrderReceipt) => {
      const digitalBookIds = receipt.items
        .filter((i) => i.format === 'digital')
        .map((i) => i.bookId);

      if (digitalBookIds.length > 0) {
        setUnlockedDigitalIds((prev) => Array.from(new Set([...prev, ...digitalBookIds])));
      }
      setLastOrder(receipt);
      setCart([]);
      showToast(`Buyurtma #${receipt.orderNumber} tasdiqlandi!`);
    },
    [showToast]
  );

  const handleOpenReader = useCallback((bookId: string) => {
    setReaderBookId(bookId);
    setRecentlyViewedIds((prev) => [bookId, ...prev.filter((id) => id !== bookId)].slice(0, 12));
  }, []);

  const handleUpdateReadingProgress = useCallback(
    (bookId: string, page: number, totalPages: number) => {
      setReadingProgress((prev) => ({
        ...prev,
        [bookId]: {
          bookId,
          currentPage: page,
          totalPages,
          bookmarkedPages: prev[bookId]?.bookmarkedPages ?? [],
          lastReadAt: Date.now(),
        },
      }));
    },
    []
  );

  const handleToggleBookmark = useCallback(
    (bookId: string, page: number, totalPages: number) => {
      setReadingProgress((prev) => {
        const existing = prev[bookId] ?? {
          bookId,
          currentPage: page,
          totalPages,
          bookmarkedPages: [],
          lastReadAt: Date.now(),
        };
        const hasBookmark = existing.bookmarkedPages.includes(page);
        const nextBookmarks = hasBookmark
          ? existing.bookmarkedPages.filter((p) => p !== page)
          : [...existing.bookmarkedPages, page];

        showToast(hasBookmark ? 'Xatcho‘p olib tashlandi' : 'Sahifaga xatcho‘p qo‘yildi');
        return {
          ...prev,
          [bookId]: {
            ...existing,
            bookmarkedPages: nextBookmarks,
            lastReadAt: Date.now(),
          },
        };
      });
    },
    [showToast]
  );

  const handleToggleBookInReadingList = useCallback(
    (listId: string, bookId: string) => {
      const book = BOOKS_BY_ID[bookId];
      setReadingLists((prev) =>
        prev.map((list) => {
          if (list.id !== listId) return list;
          const exists = list.bookIds.includes(bookId);
          if (book) {
            showToast(
              exists
                ? `«${book.title}» «${list.name}» ro‘yxatidan olib tashlandi`
                : `«${book.title}» «${list.name}» ro‘yxatiga qo‘shildi`
            );
          }
          return {
            ...list,
            bookIds: exists
              ? list.bookIds.filter((id) => id !== bookId)
              : [bookId, ...list.bookIds],
          };
        })
      );
    },
    [showToast]
  );

  const handleCreateReadingList = useCallback(
    (name: string, description: string) => {
      const newList: ReadingList = {
        id: `list-${Date.now()}`,
        name,
        description,
        bookIds: [],
      };
      setReadingLists((prev) => [...prev, newList]);
      showToast(`«${name}» o‘qish ro‘yxati yaratildi`);
    },
    [showToast]
  );

  const handleDeleteReadingList = useCallback(
    (listId: string) => {
      setReadingLists((prev) => prev.filter((l) => l.id !== listId));
      showToast('O‘qish ro‘yxati o‘chirildi');
    },
    [showToast]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const selectedBook = BOOKS_BY_ID[selectedBookId] ?? BOOKS[0];
  const readerBook = readerBookId ? BOOKS_BY_ID[readerBookId] ?? null : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#163024]">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <div className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            books={BOOKS}
            wishlistIds={wishlistIds}
            recentlyViewedIds={recentlyViewedIds}
            onNavigate={navigateTo}
            onSearchCatalog={handleSearchCatalog}
            onSelectCategory={handleSelectCategory}
            onSelectBook={handleSelectBook}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onOpenReader={handleOpenReader}
          />
        )}

        {currentPage === 'catalog' && (
          <CatalogPage
            books={BOOKS}
            wishlistIds={wishlistIds}
            initialSearchQuery={searchQuery}
            initialCategory={selectedCategory}
            initialAuthor={selectedAuthor}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onAuthorChange={setSelectedAuthor}
            onSelectBook={handleSelectBook}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onOpenReader={handleOpenReader}
          />
        )}

        {currentPage === 'details' && selectedBook && (
          <BookDetailsPage
            book={selectedBook}
            allBooks={BOOKS}
            wishlistIds={wishlistIds}
            readingLists={readingLists}
            recentlyViewedIds={recentlyViewedIds}
            unlockedDigitalIds={unlockedDigitalIds}
            onBack={() => navigateTo('catalog')}
            onSelectBook={handleSelectBook}
            onFilterByAuthor={handleFilterByAuthor}
            onFilterByCategory={handleSelectCategory}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onToggleBookInReadingList={handleToggleBookInReadingList}
            onOpenReader={handleOpenReader}
          />
        )}

        {currentPage === 'library' && (
          <DigitalLibraryPage
            books={BOOKS}
            wishlistIds={wishlistIds}
            unlockedDigitalIds={unlockedDigitalIds}
            readingLists={readingLists}
            readingProgress={readingProgress}
            recentlyViewedIds={recentlyViewedIds}
            onNavigate={navigateTo}
            onSelectBook={handleSelectBook}
            onOpenReader={handleOpenReader}
            onCreateReadingList={handleCreateReadingList}
            onDeleteReadingList={handleDeleteReadingList}
            onToggleBookInReadingList={handleToggleBookInReadingList}
            onClearRecentlyViewed={() => {
              setRecentlyViewedIds([]);
              showToast('Ko‘rilgan kitoblar tarixi tozalandi');
            }}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === 'wishlist' && (
          <WishlistPage
            books={BOOKS}
            wishlistIds={wishlistIds}
            onNavigate={navigateTo}
            onSelectBook={handleSelectBook}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onOpenReader={handleOpenReader}
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutPage
            items={cart}
            booksById={BOOKS_BY_ID}
            lastOrder={lastOrder}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onPlaceOrder={handlePlaceOrder}
            onNavigate={navigateTo}
          />
        )}
      </div>

      <Footer onNavigate={navigateTo} onSelectCategory={handleSelectCategory} />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        booksById={BOOKS_BY_ID}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          navigateTo('checkout');
        }}
        onGoToCatalog={() => navigateTo('catalog')}
      />

      <ReaderModal
        book={readerBook}
        progress={readerBook ? readingProgress[readerBook.id] : undefined}
        isUnlocked={
          readerBook
            ? readerBook.isPublicDomain || unlockedDigitalIds.includes(readerBook.id)
            : false
        }
        onClose={() => setReaderBookId(null)}
        onUpdateProgress={handleUpdateReadingProgress}
        onToggleBookmark={handleToggleBookmark}
        onAddToCart={handleAddToCart}
      />

      {/* Quiet Confirmation Toast */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-md border border-[#4A3324]/20 bg-[#163024] px-4 py-3 text-sm font-medium text-[#FBF8F3] shadow-lg"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
