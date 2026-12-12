import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Minus,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  Book,
  BookFormat,
  CartItem,
  OrderReceipt,
  PageView,
} from '../types/book';
import { formatUzs } from '../data/books';
import { BookCover } from './BookCover';

interface CheckoutPageProps {
  items: CartItem[];
  booksById: Record<string, Book>;
  lastOrder: OrderReceipt | null;
  onUpdateQuantity: (bookId: string, format: BookFormat, delta: number) => void;
  onRemoveItem: (bookId: string, format: BookFormat) => void;
  onPlaceOrder: (order: OrderReceipt) => void;
  onNavigate: (page: PageView) => void;
}

const FREE_DELIVERY_THRESHOLD = 300000;
const STANDARD_DELIVERY_FEE = 25000;

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  booksById,
  lastOrder,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onNavigate,
}) => {
  const hasPrintItems = items.some((i) => i.format === 'print');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [city, setCity] = useState('Toshkent shahri');
  const [address, setAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'courier' | 'pickup' | 'digital-only'>(
    hasPrintItems ? 'courier' : 'digital-only'
  );
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'payme-click'>(
    'payme-click'
  );
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState<OrderReceipt | null>(null);

  const subtotalUzs = items.reduce((sum, item) => {
    const book = booksById[item.bookId];
    if (!book) return sum;
    const price = item.format === 'print' ? book.priceUzs : book.digitalPriceUzs;
    return sum + price * item.quantity;
  }, 0);

  const effectiveDeliveryFee =
    !hasPrintItems || deliveryMethod === 'pickup' || deliveryMethod === 'digital-only' || subtotalUzs >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;

  const totalUzs = subtotalUzs + effectiveDeliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setErrorMsg('Iltimos, ism va familiyangizni kiriting.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      setErrorMsg('Iltimos, amaldagi telefon raqamingizni kiriting.');
      return;
    }
    if (hasPrintItems && deliveryMethod === 'courier' && !address.trim()) {
      setErrorMsg('Yetkazib berish manzilini kiriting.');
      return;
    }

    setErrorMsg('');

    const orderItems = items
      .map((item) => {
        const book = booksById[item.bookId];
        if (!book) return null;
        return {
          bookId: book.id,
          title: book.title,
          author: book.author,
          format: item.format,
          quantity: item.quantity,
          unitPriceUzs: item.format === 'print' ? book.priceUzs : book.digitalPriceUzs,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const orderNumber = `BW-${Math.floor(1000 + Math.random() * 9000)}`;
    const receipt: OrderReceipt = {
      orderNumber,
      createdAt: new Date().toLocaleString('uz-UZ'),
      customerName: customerName.trim(),
      phone: phone.trim(),
      city,
      address:
        deliveryMethod === 'pickup'
          ? 'BOOKWORLD markaziy do‘koni, Amir Temur shoh ko‘chasi, 45'
          : deliveryMethod === 'digital-only'
          ? 'Raqamli kutubxona (onlayn)'
          : address.trim(),
      deliveryMethod,
      paymentMethod,
      items: orderItems,
      subtotalUzs,
      deliveryFeeUzs: effectiveDeliveryFee,
      totalUzs,
    };

    setSubmittedOrder(receipt);
    onPlaceOrder(receipt);
  };

  const receiptToShow = submittedOrder ?? (items.length === 0 ? lastOrder : null);

  if (submittedOrder) {
    return (
      <main className="min-h-[75vh] bg-[#FBF8F3] py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-8">
          <div className="rounded-lg border border-[#163024]/20 bg-[#F2EBE0]/65 p-8 sm:p-10">
            <div className="flex items-center gap-3 text-[#163024]">
              <CheckCircle2 className="h-8 w-8 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#845938]">
                  Buyurtma qabul qilindi
                </p>
                <h1 className="font-serif text-2xl font-semibold sm:text-3xl">
                  Buyurtma #{submittedOrder.orderNumber} tasdiqlandi
                </h1>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4A3324]">
              Rahmat, {submittedOrder.customerName}! Buyurtmangiz muvaffaqiyatli
              rasmiylashtirildi. Agar buyurtmangizda elektron kitoblar bo‘lsa, ular
              Raqamli kutubxonangizda darhol ochildi.
            </p>

            <div className="mt-6 space-y-3 border-t border-[#4A3324]/15 pt-5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6A5D52]">Telefon:</span>
                <span className="font-medium text-[#163024] tabular-nums">
                  {submittedOrder.phone}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6A5D52]">Manzil:</span>
                <span className="font-medium text-[#163024] text-right">
                  {submittedOrder.city}, {submittedOrder.address}
                </span>
              </div>
            </div>

            <div className="mt-6 border-t border-[#4A3324]/15 pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#6A5D52]">
                Buyurtma tarkibi
              </p>
              <ul className="space-y-2 text-sm">
                {submittedOrder.items.map((item, idx) => (
                  <li key={idx} className="flex justify-between gap-4">
                    <span className="text-[#163024]">
                      {item.title} ({item.format === 'print' ? 'Bosma' : 'Elektron'}) ×{' '}
                      {item.quantity}
                    </span>
                    <span className="font-medium tabular-nums text-[#163024] shrink-0">
                      {formatUzs(item.unitPriceUzs * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex justify-between border-t border-[#4A3324]/15 pt-4 font-serif text-xl font-semibold text-[#163024]">
                <span>Jami to‘lov:</span>
                <span className="tabular-nums">{formatUzs(submittedOrder.totalUzs)}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('library')}
                className="inline-flex items-center gap-2 rounded-md bg-[#163024] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] hover:bg-[#1F4534] cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                <span>Raqamli kutubxonaga o‘tish</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="rounded-md border border-[#4A3324]/25 bg-[#FBF8F3] px-5 py-2.5 text-sm font-medium text-[#163024] hover:border-[#163024] cursor-pointer"
              >
                Xaridni davom ettirish
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="min-h-[75vh] bg-[#FBF8F3] py-12">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-8">
          <h1 className="font-serif text-3xl font-semibold text-[#163024]">
            Savatingiz bo‘sh
          </h1>
          <p className="mt-3 text-sm text-[#6A5D52]">
            Buyurtma berish uchun avval katalogdan kitob tanlang.
          </p>
          {receiptToShow && (
            <p className="mt-3 text-xs text-[#845938]">
              Oxirgi buyurtmangiz: #{receiptToShow.orderNumber} ({formatUzs(receiptToShow.totalUzs)})
            </p>
          )}
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="mt-6 rounded-md bg-[#163024] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] hover:bg-[#1F4534] cursor-pointer"
          >
            Katalogga o‘tish
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[75vh] bg-[#FBF8F3] py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#4A3324] hover:text-[#163024] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Katalogga qaytish</span>
        </button>

        <h1 className="font-serif text-3xl font-semibold text-[#163024] sm:text-4xl">
          Savat va buyurtmani rasmiylashtirish
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Customer & Delivery Form */}
          <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-7">
            <div className="rounded-lg border border-[#4A3324]/15 bg-[#F2EBE0]/45 p-6 space-y-4">
              <h2 className="font-serif text-xl font-semibold text-[#163024]">
                1. Xaridor ma’lumotlari
              </h2>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-md border border-[#4E2326]/30 bg-[#4E2326]/10 px-4 py-2.5 text-sm font-medium text-[#4E2326]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#4A3324]">
                    Ism va familiya (F.I.Sh.)
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Masalan: Azizbek Karimov"
                    className="h-11 w-full rounded-md border border-[#4A3324]/25 bg-white px-3.5 text-sm text-[#163024] focus:border-[#163024] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#4A3324]">
                    Telefon raqami
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="h-11 w-full rounded-md border border-[#4A3324]/25 bg-white px-3.5 text-sm tabular-nums text-[#163024] focus:border-[#163024] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#4A3324]">
                    Shahar / Viloyat
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="h-11 w-full rounded-md border border-[#4A3324]/25 bg-white px-3 text-sm text-[#163024]"
                  >
                    <option value="Toshkent shahri">Toshkent shahri</option>
                    <option value="Samarqand viloyati">Samarqand viloyati</option>
                    <option value="Buxoro viloyati">Buxoro viloyati</option>
                    <option value="Farg‘ona viloyati">Farg‘ona viloyati</option>
                    <option value="Andijon viloyati">Andijon viloyati</option>
                    <option value="Namangan viloyati">Namangan viloyati</option>
                    <option value="Xorazm viloyati">Xorazm viloyati</option>
                    <option value="Boshqa hududlar">Boshqa hududlar</option>
                  </select>
                </div>

                {hasPrintItems && deliveryMethod === 'courier' && (
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#4A3324]">
                      To‘liq manzil
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Ko‘cha, uy va xonadon raqami"
                      className="h-11 w-full rounded-md border border-[#4A3324]/25 bg-white px-3.5 text-sm text-[#163024] focus:border-[#163024] focus:outline-none"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Delivery & Payment */}
            <div className="rounded-lg border border-[#4A3324]/15 bg-[#F2EBE0]/45 p-6 space-y-5">
              <h2 className="font-serif text-xl font-semibold text-[#163024]">
                2. Yetkazib berish va to‘lov usuli
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {hasPrintItems ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('courier')}
                      className={`rounded-md border p-4 text-left transition-colors cursor-pointer ${
                        deliveryMethod === 'courier'
                          ? 'border-[#163024] bg-[#FBF8F3]'
                          : 'border-[#4A3324]/20 bg-white/60'
                      }`}
                    >
                      <p className="text-sm font-semibold text-[#163024]">
                        Kuryer orqali yetkazish
                      </p>
                      <p className="mt-1 text-xs text-[#6A5D52]">
                        {subtotalUzs >= FREE_DELIVERY_THRESHOLD
                          ? 'Bepul (300 000 so‘mdan yuqori)'
                          : `${formatUzs(STANDARD_DELIVERY_FEE)} · 1–2 ish kuni`}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('pickup')}
                      className={`rounded-md border p-4 text-left transition-colors cursor-pointer ${
                        deliveryMethod === 'pickup'
                          ? 'border-[#163024] bg-[#FBF8F3]'
                          : 'border-[#4A3324]/20 bg-white/60'
                      }`}
                    >
                      <p className="text-sm font-semibold text-[#163024]">
                        Do‘kondan olib ketish
                      </p>
                      <p className="mt-1 text-xs text-[#6A5D52]">
                        Bepul · Toshkent, Amir Temur ko‘chasi
                      </p>
                    </button>
                  </>
                ) : (
                  <div className="sm:col-span-2 rounded-md border border-[#163024] bg-[#FBF8F3] p-4">
                    <p className="text-sm font-semibold text-[#163024]">
                      Raqamli kutubxonaga tezkor yuklash
                    </p>
                    <p className="mt-1 text-xs text-[#6A5D52]">
                      Bepul · To‘lovdan so‘ng elektron kitoblar darhol ochiladi
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('payme-click')}
                  className={`rounded-md border p-3.5 text-left text-sm font-medium cursor-pointer ${
                    paymentMethod === 'payme-click'
                      ? 'border-[#163024] bg-[#FBF8F3] text-[#163024]'
                      : 'border-[#4A3324]/20 bg-white/60 text-[#4A3324]'
                  }`}
                >
                  Payme / Click
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`rounded-md border p-3.5 text-left text-sm font-medium cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-[#163024] bg-[#FBF8F3] text-[#163024]'
                      : 'border-[#4A3324]/20 bg-white/60 text-[#4A3324]'
                  }`}
                >
                  Uzcard / Humo
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash')}
                  className={`rounded-md border p-3.5 text-left text-sm font-medium cursor-pointer ${
                    paymentMethod === 'cash'
                      ? 'border-[#163024] bg-[#FBF8F3] text-[#163024]'
                      : 'border-[#4A3324]/20 bg-white/60 text-[#4A3324]'
                  }`}
                >
                  Qabul qilganda naqd
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-[#163024] px-6 py-3.5 text-sm font-semibold text-[#FBF8F3] hover:bg-[#1F4534] transition-colors cursor-pointer"
            >
              Buyurtmani tasdiqlash — {formatUzs(totalUzs)}
            </button>
          </form>

          {/* Right: Order Summary */}
          <aside className="rounded-lg border border-[#4A3324]/15 bg-[#F2EBE0]/60 p-6 lg:col-span-5">
            <h2 className="font-serif text-xl font-semibold text-[#163024]">
              Buyurtma tarkibi ({items.length})
            </h2>

            <ul className="mt-4 divide-y divide-[#4A3324]/12">
              {items.map((item) => {
                const book = booksById[item.bookId];
                if (!book) return null;
                const price =
                  item.format === 'print' ? book.priceUzs : book.digitalPriceUzs;

                return (
                  <li key={`${item.bookId}-${item.format}`} className="flex gap-3 py-3.5">
                    <div className="w-12 shrink-0">
                      <BookCover book={book} size="sm" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-sm font-semibold text-[#163024] truncate">
                        {book.title}
                      </p>
                      <p className="text-xs text-[#6A5D52]">
                        {item.format === 'print' ? 'Bosma nashr' : 'Elektron kitob'}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded border border-[#4A3324]/20 bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.bookId, item.format, -1)}
                            className="p-1 text-[#163024] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2 text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.bookId, item.format, 1)}
                            className="p-1 text-[#163024] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold tabular-nums text-[#163024]">
                            {formatUzs(price * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.bookId, item.format)}
                            className="text-[#6A5D52] hover:text-[#4E2326] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <dl className="mt-4 space-y-2 border-t border-[#4A3324]/15 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#6A5D52]">Kitoblar summasi</dt>
                <dd className="font-medium tabular-nums text-[#163024]">
                  {formatUzs(subtotalUzs)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6A5D52]">Yetkazib berish</dt>
                <dd className="font-medium tabular-nums text-[#163024]">
                  {effectiveDeliveryFee === 0 ? 'Bepul' : formatUzs(effectiveDeliveryFee)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#4A3324]/15 pt-3 font-serif text-lg font-semibold text-[#163024]">
                <dt>Jami to‘lov</dt>
                <dd className="tabular-nums">{formatUzs(totalUzs)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </main>
  );
};
