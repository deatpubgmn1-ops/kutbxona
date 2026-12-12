import { Book } from '../types/book';
import { BOOKS_PART_1 } from './booksPart1';
import { BOOKS_PART_2 } from './booksPart2';

export const BOOKS: Book[] = [...BOOKS_PART_1, ...BOOKS_PART_2];

export const BOOKS_BY_ID: Record<string, Book> = Object.fromEntries(
  BOOKS.map((book) => [book.id, book])
);

export const ALL_AUTHORS: string[] = Array.from(
  new Set(BOOKS.map((book) => book.author))
).sort((a, b) => a.localeCompare(b, 'uz'));

export function formatUzs(amount: number): string {
  return `${amount.toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;
}
