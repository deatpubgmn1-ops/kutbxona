export type CategoryId =
  | 'fiction'
  | 'business'
  | 'history'
  | 'science'
  | 'technology'
  | 'psychology'
  | 'education'
  | 'children'
  | 'literature'
  | 'biography'
  | 'personal-development'
  | 'philosophy';

export type CoverPalette = 'forest' | 'espresso' | 'cream' | 'ochre' | 'burgundy' | 'slate';

export type BookFormat = 'print' | 'digital';

export interface Book {
  id: string;
  title: string;
  author: string;
  category: CategoryId;
  description: string;
  priceUzs: number;
  digitalPriceUzs: number;
  year: number;
  rating: number;
  reviewsCount: number;
  pages: number;
  isbn: string;
  language: string;
  isPublicDomain: boolean;
  coverPalette: CoverPalette;
  featured?: boolean;
  editorialPhoto?: string;
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  subtitle: string;
  motif: 'arch' | 'compass' | 'quill' | 'orbit' | 'grid' | 'mind' | 'scroll' | 'botanical' | 'folio' | 'portrait' | 'pyramid' | 'column';
}

export interface CartItem {
  bookId: string;
  format: BookFormat;
  quantity: number;
}

export interface ReadingList {
  id: string;
  name: string;
  description: string;
  bookIds: string[];
  isDefault?: boolean;
}

export interface ReadingProgress {
  bookId: string;
  currentPage: number;
  totalPages: number;
  bookmarkedPages: number[];
  lastReadAt: number;
}

export interface OrderItemReceipt {
  bookId: string;
  title: string;
  author: string;
  format: BookFormat;
  quantity: number;
  unitPriceUzs: number;
}

export interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  deliveryMethod: 'courier' | 'pickup' | 'digital-only';
  paymentMethod: 'cash' | 'card' | 'payme-click';
  items: OrderItemReceipt[];
  subtotalUzs: number;
  deliveryFeeUzs: number;
  totalUzs: number;
}

export type PageView =
  | 'home'
  | 'catalog'
  | 'details'
  | 'library'
  | 'wishlist'
  | 'checkout';

export interface ReadingPage {
  chapterTitle: string;
  paragraphs: string[];
}

export interface BookExcerpt {
  noticeType: 'public-domain' | 'authorized-preview';
  noticeText: string;
  pages: ReadingPage[];
}
