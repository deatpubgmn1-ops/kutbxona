import React, { useMemo, useState } from 'react';
import { BookOpen, Plus, Trash2 } from 'lucide-react';
import { Book, BookFormat, PageView, ReadingList, ReadingProgress } from '../types/book';
import { CATEGORY_MAP } from '../data/categories';
import { BookCover } from './BookCover';
import { BookCard } from './BookCard';

interface DigitalLibraryPageProps {
  books: Book[];
  wishlistIds: string[];
  unlockedDigitalIds: string[];
  readingLists: ReadingList[];
  readingProgress: Record<string, ReadingProgress>;
  recentlyViewedIds: string[];
  onNavigate: (page: PageView) => void;
  onSelectBook: (bookId: string) => void;
  onOpenReader: (bookId: string) => void;
  onCreateReadingList: (name: string, description: string) => void;
  onDeleteReadingList: (listId: string) => void;
  onToggleBookInReadingList: (listId: string, bookId: string) => void;
  onClearRecentlyViewed: () => void;
  onToggleWishlist: (bookId: string) => void;
  onAddToCart: (bookId: string, format: BookFormat) => void;
}

export const DigitalLibraryPage: React.FC<DigitalLibraryPageProps> = ({
  books,
  wishlistIds,
  unlockedDigitalIds,
  readingLists,
  readingProgress,
  recentlyViewedIds,
  onNavigate,
  onSelectBook,
  onOpenReader,
  onCreateReadingList,
  onDeleteReadingList,
  onToggleBookInReadingList,
  onClearRecentlyViewed,
  onToggleWishlist,
  onAddToCart,
}) => {
  const [activeTab, setActiveTab] = useState<'shelf' | 'lists' | 'recent'>('shelf');
  const [selectedListId, setSelectedListId] = useState<string>(readingLists[0]?.id ?? 'reading');
  const [newListName, setNewListName] = useState('');
  const [newListDesc, setNewListDesc] = useState('');
  const [showNewListForm, setShowNewListForm] = useState(false);

  const digitalShelfBooks = useMemo(() => {
    const unlockedSet = new Set(unlockedDigitalIds);
    // Show purchased digital editions + books user has started reading + curated public-domain classics
    return books.filter(
      (b) => unlockedSet.has(b.id) || Boolean(readingProgress[b.id]) || b.isPublicDomain
    );
  }, [books, unlockedDigitalIds, readingProgress]);

  const activeList = useMemo(
    () => readingLists.find((l) => l.id === selectedListId) ?? readingLists[0],
    [readingLists, selectedListId]
  );

  const activeListBooks = useMemo(() => {
    if (!activeList) return [];
    return activeList.bookIds
      .map((id) => books.find((b) => b.id === id))
      .filter((b): b is Book => Boolean(b));
  }, [activeList, books]);

  const recentlyViewedBooks = useMemo(() => {
    return recentlyViewedIds
      .map((id) => books.find((b) => b.id === id))
      .filter((b): b is Book => Boolean(b));
  }, [books, recentlyViewedIds]);

  const handleCreateList = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newListName.trim()) return;
    onCreateReadingList(newListName.trim(), newListDesc.trim());
    setNewListName('');
    setNewListDesc('');
    setShowNewListForm(false);
  };

  return (
    <main className="min-h-[75vh] bg-[#FBF8F3] py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Library Header Banner */}
        <div className="grid grid-cols-1 items-stretch gap-8 border-b border-[#4A3324]/15 pb-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#845938]">
              Shaxsiy mutolaa maydoni
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-[#163024] sm:text-4xl">
              Raqamli kutubxona va o‘qish ro‘yxatlari
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4A3324]">
              Xarid qilingan elektron nashrlar, ochiq madaniy meros (Public Domain)
              kitoblari, xatcho‘plaringiz va shaxsiy mutolaa ro‘yxatlaringiz bir joyda
              jamlangan.
            </p>

            {/* Section Tabs */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('shelf')}
                className={`rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'shelf'
                    ? 'bg-[#163024] text-[#FBF8F3]'
                    : 'border border-[#4A3324]/20 bg-[#F2EBE0]/60 text-[#4A3324] hover:border-[#163024]'
                }`}
              >
                Raqamli javon ({digitalShelfBooks.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('lists')}
                className={`rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'lists'
                    ? 'bg-[#163024] text-[#FBF8F3]'
                    : 'border border-[#4A3324]/20 bg-[#F2EBE0]/60 text-[#4A3324] hover:border-[#163024]'
                }`}
              >
                O‘qish ro‘yxatlari ({readingLists.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('recent')}
                className={`rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'recent'
                    ? 'bg-[#163024] text-[#FBF8F3]'
                    : 'border border-[#4A3324]/20 bg-[#F2EBE0]/60 text-[#4A3324] hover:border-[#163024]'
                }`}
              >
                Yaqinda ko‘rilganlar ({recentlyViewedBooks.length})
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[200px] overflow-hidden rounded-lg border border-[#4A3324]/15">
              <img
                src="/src/assets/images/collection_reading_lounge_1797050388697.jpg"
                alt="BOOKWORLD raqamli kutubxona o'qish zali"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* TAB 1: Digital Bookshelf */}
        {activeTab === 'shelf' && (
          <section className="mt-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#163024]">
                  Mutolaa uchun ochiq kitoblar
                </h2>
                <p className="mt-1 text-xs text-[#6A5D52]">
                  Ochiq meros klassikalari va siz xarid qilgan elektron nashrlar
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="text-sm font-semibold text-[#163024] hover:text-[#4A3324] cursor-pointer"
              >
                Katalogdan qo‘shish
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {digitalShelfBooks.slice(0, 18).map((book) => {
                const prog = readingProgress[book.id];
                const pct = prog
                  ? Math.round(((prog.currentPage + 1) / prog.totalPages) * 100)
                  : 0;
                const isPurchased = unlockedDigitalIds.includes(book.id);

                return (
                  <article
                    key={book.id}
                    className="flex gap-4 rounded-lg border border-[#4A3324]/15 bg-[#F2EBE0]/45 p-4"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectBook(book.id)}
                      className="w-24 shrink-0 cursor-pointer"
                    >
                      <BookCover book={book} size="sm" />
                    </button>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="text-[11px] uppercase tracking-wider text-[#845938] truncate">
                        {CATEGORY_MAP[book.category].name}
                        {isPurchased ? ' · Xarid qilingan' : book.isPublicDomain ? ' · Ochiq meros' : ''}
                      </p>
                      <h3 className="mt-1 font-serif text-base font-semibold text-[#163024] line-clamp-2">
                        <button
                          type="button"
                          onClick={() => onSelectBook(book.id)}
                          className="text-left hover:underline cursor-pointer"
                        >
                          {book.title}
                        </button>
                      </h3>
                      <p className="mt-0.5 text-xs text-[#4A3324] truncate">{book.author}</p>

                      {prog && (
                        <div className="mt-2">
                          <div className="flex justify-between text-[11px] text-[#6A5D52] tabular-nums">
                            <span>O‘qilgan</span>
                            <span>{pct}%</span>
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#4A3324]/15">
                            <div
                              className="h-full bg-[#163024]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="mt-auto pt-3">
                        <button
                          type="button"
                          onClick={() => onOpenReader(book.id)}
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#163024] px-3.5 py-2 text-xs font-medium text-[#FBF8F3] hover:bg-[#1F4534] cursor-pointer"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>{prog ? 'Davom ettirish' : 'O‘qish'}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 2: Reading Lists */}
        {activeTab === 'lists' && (
          <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Sidebar Lists */}
            <aside className="space-y-4 lg:col-span-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-semibold text-[#163024]">
                  Mening ro‘yxatlarim
                </h2>
                <button
                  type="button"
                  onClick={() => setShowNewListForm((prev) => !prev)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#163024] px-3 py-1.5 text-xs font-medium text-[#163024] hover:bg-[#163024] hover:text-[#FBF8F3] transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Yangi ro‘yxat</span>
                </button>
              </div>

              {showNewListForm && (
                <form
                  onSubmit={handleCreateList}
                  className="space-y-3 rounded-lg border border-[#4A3324]/20 bg-[#F2EBE0]/65 p-4"
                >
                  <input
                    type="text"
                    required
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    placeholder="Ro‘yxat nomi (masalan: Yozgi mutolaa)"
                    className="h-10 w-full rounded border border-[#4A3324]/25 bg-white px-3 text-sm text-[#163024]"
                  />
                  <input
                    type="text"
                    value={newListDesc}
                    onChange={(e) => setNewListDesc(e.target.value)}
                    placeholder="Qisqa izoh (ixtiyoriy)"
                    className="h-10 w-full rounded border border-[#4A3324]/25 bg-white px-3 text-sm text-[#163024]"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="rounded-md bg-[#163024] px-4 py-2 text-xs font-medium text-[#FBF8F3] hover:bg-[#1F4534] cursor-pointer"
                    >
                      Saqlash
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowNewListForm(false)}
                      className="rounded-md border border-[#4A3324]/20 px-4 py-2 text-xs text-[#4A3324] cursor-pointer"
                    >
                      Bekor qilish
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-2">
                {readingLists.map((list) => {
                  const selected = activeList?.id === list.id;
                  return (
                    <div
                      key={list.id}
                      className={`flex items-center justify-between rounded-md border p-3.5 transition-colors ${
                        selected
                          ? 'border-[#163024] bg-[#163024] text-[#FBF8F3]'
                          : 'border-[#4A3324]/15 bg-[#F2EBE0]/50 text-[#163024] hover:border-[#163024]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedListId(list.id)}
                        className="flex-1 text-left cursor-pointer"
                      >
                        <p className="text-sm font-semibold">{list.name}</p>
                        <p
                          className={`mt-0.5 text-xs ${
                            selected ? 'text-[#D6CBB8]' : 'text-[#6A5D52]'
                          }`}
                        >
                          {list.bookIds.length} ta kitob
                        </p>
                      </button>

                      {!list.isDefault && (
                        <button
                          type="button"
                          onClick={() => onDeleteReadingList(list.id)}
                          aria-label={`${list.name} ro'yxatini o'chirish`}
                          className="ml-2 p-1.5 opacity-75 hover:opacity-100 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* Selected Reading List Books */}
            <div className="lg:col-span-8">
              {activeList && (
                <div>
                  <div className="mb-6 border-b border-[#4A3324]/15 pb-4">
                    <h3 className="font-serif text-2xl font-semibold text-[#163024]">
                      {activeList.name}
                    </h3>
                    {activeList.description && (
                      <p className="mt-1 text-sm text-[#6A5D52]">{activeList.description}</p>
                    )}
                  </div>

                  {activeListBooks.length === 0 ? (
                    <div className="rounded-lg border border-[#4A3324]/15 bg-[#F2EBE0]/45 p-10 text-center">
                      <p className="font-serif text-xl font-medium text-[#163024]">
                        Ushbu ro‘yxat hozircha bo‘sh
                      </p>
                      <p className="mt-2 text-sm text-[#6A5D52]">
                        Kitob sahifasidagi «Ro‘yxatga» tugmasi orqali istagan asaringizni shu
                        yerga qo‘shishingiz mumkin.
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate('catalog')}
                        className="mt-5 rounded-md bg-[#163024] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] hover:bg-[#1F4534] cursor-pointer"
                      >
                        Katalogni ko‘rish
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {activeListBooks.map((book) => (
                        <div
                          key={book.id}
                          className="flex flex-col gap-4 rounded-lg border border-[#4A3324]/15 bg-[#FBF8F3] p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => onSelectBook(book.id)}
                              className="w-16 shrink-0 cursor-pointer"
                            >
                              <BookCover book={book} size="sm" />
                            </button>
                            <div>
                              <p className="text-xs text-[#845938]">
                                {CATEGORY_MAP[book.category].name}
                              </p>
                              <h4 className="font-serif text-lg font-semibold text-[#163024]">
                                <button
                                  type="button"
                                  onClick={() => onSelectBook(book.id)}
                                  className="text-left hover:underline cursor-pointer"
                                >
                                  {book.title}
                                </button>
                              </h4>
                              <p className="text-xs text-[#4A3324]">{book.author}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => onOpenReader(book.id)}
                              className="inline-flex items-center gap-1.5 rounded-md bg-[#163024] px-3.5 py-2 text-xs font-medium text-[#FBF8F3] hover:bg-[#1F4534] cursor-pointer"
                            >
                              <BookOpen className="h-3.5 w-3.5" />
                              <span>O‘qish</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleBookInReadingList(activeList.id, book.id)}
                              className="rounded-md border border-[#4A3324]/25 px-3 py-2 text-xs text-[#4A3324] hover:border-[#163024] hover:text-[#163024] cursor-pointer"
                            >
                              Olib tashlash
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {/* TAB 3: Recently Viewed */}
        {activeTab === 'recent' && (
          <section className="mt-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#163024]">
                  Yaqinda ko‘rilgan kitoblar
                </h2>
                <p className="mt-1 text-xs text-[#6A5D52]">
                  Siz oxirgi marta ko‘zdan kechirgan asarlar tarixi
                </p>
              </div>
              {recentlyViewedBooks.length > 0 && (
                <button
                  type="button"
                  onClick={onClearRecentlyViewed}
                  className="text-xs font-semibold text-[#845938] hover:text-[#163024] cursor-pointer"
                >
                  Tarixni tozalash
                </button>
              )}
            </div>

            {recentlyViewedBooks.length === 0 ? (
              <div className="rounded-lg border border-[#4A3324]/15 bg-[#F2EBE0]/45 p-10 text-center">
                <p className="font-serif text-xl font-medium text-[#163024]">
                  Hali birorta kitob ko‘rilmagan
                </p>
                <p className="mt-2 text-sm text-[#6A5D52]">
                  Katalogdan kitob sahifalarini ochganingizda ular shu yerda aks etadi.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="mt-5 rounded-md bg-[#163024] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] hover:bg-[#1F4534] cursor-pointer"
                >
                  Katalogga o‘tish
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {recentlyViewedBooks.map((book) => (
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
          </section>
        )}
      </div>
    </main>
  );
};
