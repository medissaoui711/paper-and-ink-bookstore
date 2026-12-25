/**
 * Sample catalog data for the Paper & Ink prototype (Phase 1).
 *
 * This file is the single source of book data today. In Phase 2 it is
 * replaced by database queries (Supabase `books` table); keep the `Book`
 * shape stable so pages and components do not change.
 */

export type StockState = "in" | "low" | "out";

export interface Book {
  id: number;
  slug: string;
  title: string;
  author: string;
  category: string;
  /** Price in whole US dollars. Phase 2 moves to price_cents in the DB. */
  price: number;
  /** Compare-at (before discount) price, 0 when not on sale. */
  oldPrice: number;
  stars: number;
  stock: StockState;
  coverClass: string;
  pages: number;
  year: number;
  publisher: string;
  description: string;
  /** Real cover image path under public/, when available. */
  coverImage?: string;
  /** Launch badge text, e.g. "Launch price". */
  badge?: string;
  /** Digital format note, e.g. "Ebook · PDF + EPUB". */
  format?: string;
  /** Free sample download URL. */
  sampleUrl?: string;
  /** Short contents list for the detail page. */
  contents?: string[];
  /** Author biography paragraphs for the detail page. */
  authorBio?: string[];
  /** Availability override text (digital titles). */
  availability?: string;
}

export const STOCK_TEXT: Record<StockState, string> = {
  in: "In stock",
  low: "Only a few copies left",
  out: "Out of stock",
};

export const BOOKS: Book[] = [
  {
    id: 8,
    slug: "answer-faster-stay-human",
    title: "Answer Faster, Stay Human",
    author: "Mohamed Issaoui",
    category: "Practical AI Guides",
    price: 19,
    oldPrice: 24,
    stars: 0,
    stock: "in",
    coverClass: "c1",
    pages: 167,
    year: 2026,
    publisher: "Paper & Ink",
    description:
      "A practical guide to automating customer service with AI for small businesses — without sounding like a robot. Build a supervised system where AI triages, drafts and answers the routine, while a human decides every sensitive conversation. Ebook in PDF + EPUB, generated with artificial intelligence and edited and approved by the author.",
    coverImage: "/covers/answer-faster-stay-human.png",
    badge: "Launch price",
    format: "Ebook · PDF + EPUB",
    sampleUrl:
      "https://raw.githubusercontent.com/medissaoui711/paper-and-ink-bookstore/main/books/answer-faster-stay-human/dist/sample-chapter-01.pdf",
    contents: [
      "11 chapters, from auditing your inbox to a 30-day implementation plan",
      "The routine / judgment / sensitive triage system (Answer · Draft · Escalate)",
      "22 ready-to-copy message templates for chat and email",
      "13 prompts and 3 checklists for supervised AI replies",
      "Complaints, refunds and follow-ups without losing the human touch",
    ],
    authorBio: [
      "Mohamed Issaoui is an AI-powered full-stack developer who builds practical software for small businesses, including customer-messaging and order-confirmation systems. He also creates practical content that simplifies artificial intelligence and programming for non-specialists.",
      "He writes guides for owners who want the speed of AI without losing the human judgment their customers trust. This book was generated with artificial intelligence and edited and approved by the author.",
    ],
    availability: "Digital ebook — checkout coming soon",
  },
  { id: 0, slug: "season-of-migration-to-the-north", title: "Season of Migration to the North", author: "Tayeb Salih", category: "Fiction", price: 16, oldPrice: 22, stars: 5, stock: "in", coverClass: "c1", pages: 176, year: 1966, publisher: "NYRB Classics", description: "A young Sudanese man returns home from London and meets Mustafa Sa'eed, whose past in England hides a dark secret. The novel that redefined Arabic literature in English translation." },
  { id: 1, slug: "men-in-the-sun", title: "Men in the Sun", author: "Ghassan Kanafani", category: "Fiction", price: 13, oldPrice: 0, stars: 5, stock: "low", coverClass: "c2", pages: 160, year: 1963, publisher: "Lynne Rienner", description: "Three Palestinian refugees hide in a water tank to cross into Kuwait. A short, devastating novella about dignity, desperation and silence." },
  { id: 2, slug: "memory-in-the-flesh", title: "Memory in the Flesh", author: "Ahlam Mosteghanemi", category: "Fiction", price: 18, oldPrice: 24, stars: 4, stock: "in", coverClass: "c3", pages: 320, year: 1993, publisher: "Bloomsbury", description: "A wounded painter in exile falls for the daughter of his fallen comrade. A lyrical novel of love, memory and a homeland that will not let go." },
  { id: 3, slug: "the-muqaddimah", title: "The Muqaddimah", author: "Ibn Khaldun", category: "Ideas", price: 28, oldPrice: 36, stars: 5, stock: "in", coverClass: "c4", pages: 480, year: 1377, publisher: "Princeton University Press", description: "Written in 1377, the founding text of sociology and historiography: how dynasties rise on group solidarity and decay within four generations." },
  { id: 4, slug: "the-arabs-a-history", title: "The Arabs: A History", author: "Eugene Rogan", category: "History", price: 24, oldPrice: 0, stars: 4, stock: "in", coverClass: "c5", pages: 704, year: 2009, publisher: "Basic Books", description: "Five centuries of Arab history told from Arab sources, from the Ottoman conquest to the present day. The standard one-volume history in English." },
  { id: 5, slug: "the-days", title: "The Days", author: "Taha Hussein", category: "Memoir", price: 15, oldPrice: 19, stars: 4, stock: "low", coverClass: "c6", pages: 256, year: 1929, publisher: "AUC Press", description: "The blind boy from a poor Egyptian village who became the dean of Arabic literature tells his own story, with wit and unsparing honesty." },
  { id: 6, slug: "i-yusuf", title: "I, Yusuf", author: "Ayman Otoom", category: "Fiction", price: 17, oldPrice: 0, stars: 4, stock: "out", coverClass: "c7", pages: 352, year: 2019, publisher: "Interlink Books", description: "The story of Joseph retold as a contemporary novel of prison, patience and prophecy. Currently out of stock — join the waitlist." },
  { id: 7, slug: "cities-of-salt", title: "Cities of Salt", author: "Abdelrahman Munif", category: "Fiction", price: 21, oldPrice: 27, stars: 5, stock: "in", coverClass: "c8", pages: 640, year: 1984, publisher: "Vintage", description: "Oil arrives in a desert oasis and a whole way of life vanishes. The great epic of what wealth does to a place that never asked for it." },
];

export const CATEGORIES: string[] = ["All", ...new Set(BOOKS.map((b) => b.category))];

export function getBookBySlug(slug: string): Book | undefined {
  return BOOKS.find((b) => b.slug === slug);
}

export function getBookById(id: number): Book | undefined {
  return BOOKS.find((b) => b.id === id);
}

export function money(n: number): string {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}
